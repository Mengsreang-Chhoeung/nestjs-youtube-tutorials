// A JWT built by hand, to show what is inside. Use a library in real code.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const secret = randomBytes(32);
const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
const decode = (part: string) => JSON.parse(Buffer.from(part, 'base64url').toString());
const signature = (data: string) => createHmac('sha256', secret).update(data).digest('base64url');

function verify(token: string): boolean {
  const [header = '', payload = '', given = ''] = token.split('.');
  const expected = Buffer.from(signature(`${header}.${payload}`));
  const actual = Buffer.from(given);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

const header = encode({ alg: 'HS256', typ: 'JWT' });
const payload = encode({ sub: 1, name: 'Dara' });
const token = `${header}.${payload}.${signature(`${header}.${payload}`)}`;

console.log('Token:', token);
console.log('Anyone can read it:', decode(payload));
console.log('Signature valid:', verify(token));

const forged = `${header}.${encode({ sub: 2, name: 'Sokha' })}.${token.split('.')[2]}`;
console.log('Changed to Sokha, signature valid:', verify(forged));
