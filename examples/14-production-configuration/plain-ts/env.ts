// Every environment variable is text, and it may be missing.
const env = { PORT: '30OO', DEBUG: 'false' } as Record<string, string | undefined>;

console.log('Trusted:');
console.log('  port =', Number(env.PORT));
console.log('  debug =', Boolean(env.DEBUG));

console.log('Checked:');
const problems: string[] = [];
if (!/^\d+$/.test(env.PORT ?? '')) problems.push('PORT must be a number');
if (env.DEBUG !== 'true' && env.DEBUG !== 'false') problems.push('DEBUG must be true or false');
if (!env.API_KEY) problems.push('API_KEY is required');
console.log('  debug =', env.DEBUG === 'true');
console.log('  problems:', problems);
