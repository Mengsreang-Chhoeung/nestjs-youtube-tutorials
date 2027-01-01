// A request passes through steps. Any step can stop it.
type Request = { studentId?: string; roomId: string };

const rooms = new Map([[1, 'Quiet Room'], [2, 'Group Room']]);

function handle(request: Request): string {
  console.log('  1. write it in the log');

  console.log('  2. check who is asking');
  if (!request.studentId) return '401 Who are you?';

  console.log('  3. check the input');
  const id = Number(request.roomId);
  if (!Number.isInteger(id)) return '400 Room id must be a number';

  console.log('  4. do the work');
  const room = rooms.get(id);
  return room ? `200 ${room}` : '404 Room not found';
}

console.log(handle({ studentId: 's1', roomId: '1' }));
console.log(handle({ studentId: 's1', roomId: 'abc' }));
console.log(handle({ roomId: 'abc' }));
