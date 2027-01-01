// Expected errors have a name. Anything else is a bug and stays private.
class DuplicateError extends Error {}

const saved = new Set<string>(['https://nestjs.com']);

function save(url: string): void {
  if (saved.has(url)) throw new DuplicateError('This address is already saved');
  if (url === 'crash') throw new Error('disk /var/data is full');
  saved.add(url);
}

// WRONG: the caller cannot tell success from failure without reading the body.
function badHandler(url: string) {
  try {
    save(url);
  } catch {
    return { status: 200, body: 'something went wrong' };
  }
  return { status: 200, body: 'saved' };
}

// One place turns errors into responses.
function goodHandler(url: string) {
  try {
    save(url);
    return { status: 201, body: 'saved' };
  } catch (error) {
    if (error instanceof DuplicateError) return { status: 409, body: error.message };
    console.error('  log for the developer:', (error as Error).message);
    return { status: 500, body: 'Internal server error' };
  }
}

for (const url of ['https://nestjs.com', 'crash']) {
  console.log('bad ', badHandler(url));
  console.log('good', goodHandler(url));
}
