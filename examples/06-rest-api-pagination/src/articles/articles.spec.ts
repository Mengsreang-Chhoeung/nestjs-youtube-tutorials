import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

type Page = { items: { id: number }[]; nextCursor: string | null };

describe('pagination', () => {
  let app: INestApplication;
  let url: string;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = `${await app.getUrl()}/articles`;
  });

  afterEach(async () => {
    await app.close();
  });

  const page = async (path: string) => (await (await fetch(`${url}/${path}`)).json()) as Page;
  const ids = (result: Page) => result.items.map((article) => article.id);
  const publish = () =>
    fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: 'Breaking news' }),
    });

  it('repeats an article with offset when one is published', async () => {
    expect(ids(await page('offset?page=1'))).toEqual([10, 9, 8]);
    await publish();
    expect(ids(await page('offset?page=2'))).toEqual([8, 7, 6]);
  });

  it('skips an article with offset when one is deleted', async () => {
    await fetch(`${url}/10`, { method: 'DELETE' });
    expect(ids(await page('offset?page=2'))).toEqual([6, 5, 4]);
  });

  it('continues from the same place with a cursor', async () => {
    const first = await page('cursor');
    await publish();

    expect(ids(await page(`cursor?cursor=${first.nextCursor}`))).toEqual([7, 6, 5]);
  });

  it('returns no cursor on the last page', async () => {
    const result = await page('cursor?limit=10');

    expect(result.items).toHaveLength(10);
    expect(result.nextCursor).toBeNull();
  });

  it('rejects a huge limit and a broken cursor', async () => {
    expect((await fetch(`${url}/offset?limit=1000`)).status).toBe(400);
    expect((await fetch(`${url}/cursor?cursor=abc`)).status).toBe(400);
  });
});
