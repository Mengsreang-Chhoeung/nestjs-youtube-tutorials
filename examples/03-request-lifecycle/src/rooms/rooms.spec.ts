import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../app.module.js';

describe('request lifecycle', () => {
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

  async function get(path: string, headers: Record<string, string> = {}) {
    const response = await fetch(`${url}${path}`, { headers });
    await response.text();
    return response.status;
  }

  const stages = () => lines.map((line) => line.slice(0, line.indexOf(']') + 1));

  it('runs the stages in order', async () => {
    expect(await get('/rooms/1', { 'x-student-id': 's1' })).toBe(200);
    await vi.waitFor(() =>
      expect(stages()).toEqual([
        '[1 middleware]',
        '[2 guard]',
        '[3 interceptor]',
        '[4 pipe]',
        '[5 controller]',
        '[6 service]',
        '[7 interceptor]',
        '[8 response]',
      ]),
    );
  });

  it('stops at the guard before the pipe sees bad input', async () => {
    expect(await get('/rooms/abc')).toBe(401);
    await vi.waitFor(() =>
      expect(stages()).toEqual(['[1 middleware]', '[2 guard]', '[filter]', '[8 response]']),
    );
  });

  it('stops at the pipe before the controller runs', async () => {
    expect(await get('/rooms/abc', { 'x-student-id': 's1' })).toBe(400);
    await vi.waitFor(() => expect(stages()).toContain('[8 response]'));
    expect(stages()).not.toContain('[5 controller]');
  });

  it('runs no stage for a route that does not exist', async () => {
    expect(await get('/nothing')).toBe(404);
    expect(lines).toEqual([]);
  });
});
