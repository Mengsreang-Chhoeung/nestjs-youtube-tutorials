import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from './app.module.js';

describe('error responses', () => {
  let app: INestApplication;
  let url: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = await app.getUrl();
  });

  afterAll(async () => {
    await app.close();
  });

  async function send(path: string, body?: string) {
    const response = await fetch(`${url}${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'content-type': 'application/json' },
      body,
    });
    return { status: response.status, body: (await response.json()) as Record<string, unknown> };
  }

  it.each([
    ['a missing bookmark', '/bookmarks/9', undefined, 404, 'BOOKMARK_NOT_FOUND'],
    ['a duplicate', '/bookmarks', '{"url":"https://nestjs.com","title":"x"}', 409, 'DUPLICATE_BOOKMARK'],
    ['invalid input', '/bookmarks', '{"url":"no"}', 400, 'BAD_REQUEST'],
    ['broken JSON', '/bookmarks', '{', 400, 'BAD_REQUEST'],
    ['an unknown route', '/nothing', undefined, 404, 'NOT_FOUND'],
  ])('uses one shape for %s', async (_name, path, body, status, code) => {
    const result = await send(path, body);

    expect(result.status).toBe(status);
    expect(result.body).toMatchObject({ statusCode: status, code });
  });

  it('hides the details of an unexpected error', async () => {
    const result = await send('/bookmarks/export');

    expect(result.status).toBe(500);
    expect(result.body).toMatchObject({ code: 'INTERNAL_ERROR', message: 'Something went wrong' });
    expect(result.body.errorId).toBeTruthy();
    expect(JSON.stringify(result.body)).not.toContain('files.internal');
  });
});
