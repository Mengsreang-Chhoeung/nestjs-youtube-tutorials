import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from './app.module.js';

describe('middleware, guard, and interceptor', () => {
  let app: INestApplication;
  let url: string;
  const lines: string[] = [];

  beforeAll(async () => {
    vi.spyOn(console, 'log').mockImplementation((line: string) => void lines.push(line));
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = await app.getUrl();
  });

  afterAll(async () => {
    await app.close();
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    lines.length = 0;
  });

  async function get(path: string, key?: string) {
    const response = await fetch(`${url}${path}`, {
      headers: key ? { 'x-api-key': key } : {},
    });
    const body = await response.json();
    // The log line is written just after the response is sent.
    await vi.waitFor(() => expect(lines.some((line) => line.startsWith('[log]'))).toBe(true));
    return { status: response.status, body, id: response.headers.get('x-request-id') };
  }

  it('wraps the result and logs the request with its ID', async () => {
    const result = await get('/notes', 'demo-key');

    expect(result.status).toBe(200);
    expect(result.body.data).toHaveLength(2);
    expect(lines.at(-1)).toBe(`[log] ${result.id} GET /notes 200`);
  });

  it('logs a refused request, but never times it', async () => {
    const result = await get('/notes', 'wrong');

    expect(result.status).toBe(401);
    expect(lines).toEqual([`[log] ${result.id} GET /notes 401`]);
  });

  it('lets a public route through without a key', async () => {
    expect((await get('/health')).status).toBe(200);
  });

  it('logs unknown paths, which no guard sees', async () => {
    const result = await get('/nothing');

    expect(result.status).toBe(404);
    expect(result.id).toBeTruthy();
  });
});
