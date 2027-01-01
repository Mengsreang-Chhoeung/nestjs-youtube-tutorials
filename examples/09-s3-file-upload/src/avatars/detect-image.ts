export type ImageType = { contentType: 'image/png' | 'image/jpeg'; extension: 'png' | 'jpg' };

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG = Buffer.from([0xff, 0xd8, 0xff]);

// Look at the first bytes of the file. A name or a header can say anything.
export function detectImage(file: Buffer): ImageType | undefined {
  if (file.subarray(0, PNG.length).equals(PNG)) {
    return { contentType: 'image/png', extension: 'png' };
  }
  if (file.subarray(0, JPEG.length).equals(JPEG)) {
    return { contentType: 'image/jpeg', extension: 'jpg' };
  }
  return undefined;
}
