// TypeScript types disappear when the code runs. Outside input must be checked.
type Registration = { name: string; age: number };

const body = '{ "name": "   ", "age": "twenty", "isAdmin": true }';

const trusted = JSON.parse(body) as Registration; // "as" checks nothing
console.log('Trusted:', trusted);

function parseRegistration(input: Record<string, unknown>): Registration {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (name.length < 2) throw new Error('name needs at least 2 characters');
  if (typeof input.age !== 'number') throw new Error('age must be a number');
  return { name, age: input.age }; // only the fields we expect
}

for (const text of [body, '{ "name": "  Dara ", "age": 20, "isAdmin": true }']) {
  try {
    console.log('Checked:', parseRegistration(JSON.parse(text)));
  } catch (error) {
    console.log('Rejected:', (error as Error).message);
  }
}
