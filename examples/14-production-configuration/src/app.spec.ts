import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from './app.module.js';
import { validateEnv } from './config/env.js';

const valid = { API_KEY: 'test-key-0123456789' };

describe('validateEnv', () => {
  it('fills defaults and converts types', () => {
    expect(validateEnv(valid)).toMatchObject({ PORT: 3000, DEBUG: false });
  });

  it('reads the text "false" as false', () => {
    expect(validateEnv({ ...valid, DEBUG: 'false' }).DEBUG).toBe(false);
  });

  it('reports every problem at once', () => {
    expect(() => validateEnv({ PORT: 'abc', DEBUG: 'yes' })).toThrow(/PORT[\s\S]*DEBUG[\s\S]*API_KEY/);
  });

  it('refuses debug in production', () => {
    expect(() => validateEnv({ ...valid, NODE_ENV: 'production', DEBUG: 'true' })).toThrow(
      'DEBUG must be false in production',
    );
  });
});

describe('the application', () => {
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

  it('shows safe settings and not the secret', async () => {
    const body = await (await fetch(`${url}/config`)).json();

    expect(body).toEqual({ environment: 'test', debug: false });
  });

  it('protects the reports with the key', async () => {
    const get = (headers: Record<string, string>) => fetch(`${url}/reports`, { headers });

    expect((await get({})).status).toBe(401);
    expect((await get({ 'x-api-key': valid.API_KEY })).status).toBe(200);
  });
});
