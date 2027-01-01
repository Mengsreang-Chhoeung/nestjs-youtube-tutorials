// A hidden clock makes the answer change every day. A clock you pass in does not.
const DAY = 24 * 60 * 60 * 1000;
const due = new Date('2026-03-10T00:00:00Z');

const daysLateHidden = () => Math.max(0, Math.floor((Date.now() - due.getTime()) / DAY));

const daysLate = (now: Date) => Math.max(0, Math.floor((now.getTime() - due.getTime()) / DAY));

console.log('Hidden clock, depends on today:', daysLateHidden());
console.log('Given clock, always 3:', daysLate(new Date('2026-03-13T00:00:00Z')));
