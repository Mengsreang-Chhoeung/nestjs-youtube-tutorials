// A feed shows the newest article first. A higher ID is newer.
const articles = [5, 4, 3, 2, 1];

// Offset: "skip this many, then take two".
const byOffset = (skip: number) => articles.slice(skip, skip + 2);

// Cursor: "take two that are older than this one".
const byCursor = (after: number) => articles.filter((id) => id < after).slice(0, 2);

console.log('Page 1:', byOffset(0));

articles.unshift(6); // someone publishes while you read

console.log('Page 2 by offset:', byOffset(2), '<- 4 again');
console.log('Page 2 by cursor:', byCursor(4));
