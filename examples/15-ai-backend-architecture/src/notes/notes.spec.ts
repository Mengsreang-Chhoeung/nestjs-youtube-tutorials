import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

describe('notes API', () => {
  let app: INestApplication;
  let url: string;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = `${await app.getUrl()}/notes`;
  });

  afterEach(async () => {
    await app.close();
  });

  const send = (user: string, method: string, path = '', body?: object) =>
    fetch(`${url}${path}`, {
      method,
      headers: { 'x-user-id': user, 'content-type': 'application/json' },
      body: body && JSON.stringify(body),
    });

  it('lists only your own notes', async () => {
    const notes = (await (await send('dara', 'GET')).json()) as { title: string }[];

    expect(notes.map((note) => note.title)).toEqual(['Exam plan']);
  });

  it('creates and updates a note', async () => {
    expect((await send('dara', 'POST', '', { title: 'Lab' })).status).toBe(201);
    expect((await send('dara', 'PATCH', '/3', { title: 'Lab 2' })).status).toBe(200);
  });

  // A claim to check: "a note without a title is accepted". The test says no.
  it('refuses a new note without a title', async () => {
    expect((await send('dara', 'POST', '', { body: 'x' })).status).toBe(400);
  });
});
