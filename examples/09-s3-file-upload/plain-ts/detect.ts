// A file name is only a claim. The bytes show what the file starts with.
import { detectImage } from '../src/avatars/detect-image.ts';

const files = [
  { name: 'photo.png', bytes: Buffer.from('89504e470d0a1a0a', 'hex') },
  { name: 'cat.png', bytes: Buffer.from('<html><script>alert(1)</script></html>') },
];

for (const { name, bytes } of files) {
  const byName = name.endsWith('.png') ? 'image' : 'not an image';
  const byBytes = detectImage(bytes) ? 'image' : 'not an image';
  console.log(`${name}: by name = ${byName}, by bytes = ${byBytes}`);
}
