import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

describe('registration input', () => {
  let app: INestApplication;
  let url: string;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = `${await app.getUrl()}/registrations`;
  });

  afterEach(async () => {
    await app.close();
  });

  const valid = { name: '  Dara ', email: 'dara@example.com', age: 20 };

  async function post(body: unknown) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  }

  it('saves clean input', async () => {
    const result = await post(valid);

    expect(result.status).toBe(201);
    expect(result.body).toEqual({ id: 1, name: 'Dara', email: 'dara@example.com', age: 20 });
  });

  it('rejects bad values and saves nothing', async () => {
    const result = await post({ name: '   ', email: 'dara', age: 'twenty' });

    expect(result.status).toBe(400);
    expect((await fetch(`${url}/1`)).status).toBe(404);
  });

  it('rejects a number sent as text', async () => {
    expect((await post({ ...valid, age: '20' })).status).toBe(400);
  });

  it('rejects a field the DTO does not declare', async () => {
    const result = await post({ ...valid, isAdmin: true });

    expect(result.status).toBe(400);
    expect(result.body.message).toEqual(['property isAdmin should not exist']);
  });

  it('rejects an id that is not a number', async () => {
    expect((await fetch(`${url}/abc`)).status).toBe(400);
  });
});
