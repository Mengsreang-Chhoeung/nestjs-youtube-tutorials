import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

// Needs the storage: npm run storage:up
describe('avatar upload', () => {
  let app: INestApplication;
  let url: string;
  const png = readFileSync('samples/dot.png');

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = `${await app.getUrl()}/users`;
  });

  afterAll(async () => {
    await app.close();
  });

  async function upload(user: number, bytes: Buffer, name = 'photo.png') {
    const form = new FormData();
    form.append('file', new Blob([new Uint8Array(bytes)], { type: 'image/png' }), name);
    return fetch(`${url}/${user}/avatar`, { method: 'POST', body: form });
  }

  it('stores an image and returns a link that works', async () => {
    expect((await upload(1, png)).status).toBe(201);

    const { url: link } = (await (await fetch(`${url}/1/avatar`)).json()) as { url: string };
    const download = await fetch(link);

    expect(download.headers.get('content-type')).toBe('image/png');
    expect(Buffer.from(await download.arrayBuffer())).toEqual(png);
    expect((await fetch(link.split('?')[0]!)).status).toBe(403); // no signature, no file
  });

  it('rejects HTML that calls itself a PNG', async () => {
    expect((await upload(2, Buffer.from('<html></html>'))).status).toBe(400);
    expect((await fetch(`${url}/2/avatar`)).status).toBe(404);
  });

  it('rejects a file over 1 MB', async () => {
    const big = Buffer.concat([png, Buffer.alloc(1024 * 1024)]);

    expect((await upload(3, big)).status).toBe(413);
  });

  it('ignores the file name sent by the client', async () => {
    const response = await upload(4, png, '../../secrets.png');

    expect(((await response.json()) as { key: string }).key).toMatch(/^users\/4\/[0-9a-f-]{36}\.png$/);
  });
});
