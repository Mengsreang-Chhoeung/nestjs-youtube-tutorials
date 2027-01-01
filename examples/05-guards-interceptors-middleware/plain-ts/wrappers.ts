// Three ways to add behavior around a handler, without changing the handler.
type Request = { path: string; key?: string };
type Response = { status: number; body: string };
type Handler = (request: Request) => Response;

const listNotes: Handler = () => ({ status: 200, body: 'two notes' });

// Like middleware: sees every request and its final status.
const logged = (next: Handler): Handler => (request) => {
  const response = next(request);
  console.log(`  log: ${request.path} ${response.status}`);
  return response;
};

// Like a guard: may this request continue?
const guarded = (next: Handler): Handler => (request) =>
  request.key === 'demo-key' ? next(request) : { status: 401, body: 'no' };

// Like an interceptor: works before and after, and can change the result.
const timed = (next: Handler): Handler => (request) => {
  const start = performance.now();
  const response = next(request);
  console.log(`  timing: ${(performance.now() - start).toFixed(1)} ms`);
  return { ...response, body: `{ data: ${response.body} }` };
};

const app = logged(guarded(timed(listNotes)));

console.log('With the key:');
console.log(app({ path: '/notes', key: 'demo-key' }));

console.log('Without the key:');
console.log(app({ path: '/notes' }));
