import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

describe('JWT authentication', () => {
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

  async function login(username: string, password: string) {
    const response = await fetch(`${url}/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    return { status: response.status, ...((await response.json()) as { accessToken: string }) };
  }

  const profile = async (token?: string) =>
    fetch(`${url}/profile`, { headers: token ? { authorization: `Bearer ${token}` } : {} });

  it('returns the profile of the person in the token', async () => {
    const { accessToken } = await login('dara', 'dara-password');
    const response = await profile(accessToken);

    expect(await response.json()).toEqual({ id: 1, username: 'dara' });
  });

  it('gives the same answer for a wrong password and an unknown user', async () => {
    expect((await login('dara', 'wrong')).status).toBe(401);
    expect((await login('nobody', 'wrong')).status).toBe(401);
  });

  it('rejects a missing token', async () => {
    expect((await profile()).status).toBe(401);
  });

  it('rejects a token whose payload was changed', async () => {
    const { accessToken } = await login('dara', 'dara-password');
    const [header, , signature] = accessToken.split('.');
    const payload = Buffer.from(JSON.stringify({ sub: 2 })).toString('base64url');

    expect((await profile(`${header}.${payload}.${signature}`)).status).toBe(401);
  });

  it('rejects an expired token', async () => {
    const expired = await app.get(JwtService).signAsync({ sub: 1 }, { expiresIn: -1 });

    expect((await profile(expired)).status).toBe(401);
  });
});
