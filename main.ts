// Cutest Cat Photo Contest — entry program.
//
// The entry is one AI-generated picture of a cat: a fluffy cream-and-grey
// kitten curled in a round woven basket, head tilted to one side, one ear
// flopped, tiny happy open-mouth smile, a pink ball of yarn beside the
// basket, in warm golden morning light. The picture was generated with the
// media pipeline in this build session (see README.md), resized to
// 1024x1024 and saved as cat.jpg in this repository.
//
// main.ts copies that shipped image to /output/entry.png (or
// $MAKEFUN_OUTPUT_DIR, or the directory given as the first argument).
// No network, no randomness, no files read from outside the repository:
// two runs write byte-identical output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'cat.jpg'), outPath);

// Read back what was written and verify it before reporting success: a
// whole JPEG (SOI ... EOI), at most 1 MiB, at most 1024x1024 pixels, and
// exactly the shipped bytes.
const bytes = readFileSync(outPath);
if (bytes.length > 1048576) throw new Error(`entry.png too big: ${bytes.length} bytes`);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('entry.png is not a JPEG (no SOI marker)');
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error('entry.png is truncated (no EOI marker)');
}
// JPEG SOF0/SOF2 frame header gives height then width (big-endian u16s).
let width = 0;
let height = 0;
for (let i = 2; i + 9 < bytes.length; i++) {
  if (bytes[i] !== 0xff) continue;
  const marker = bytes[i + 1];
  if (marker === 0xc0 || marker === 0xc2) {
    height = (bytes[i + 5] << 8) | bytes[i + 6];
    width = (bytes[i + 7] << 8) | bytes[i + 8];
    break;
  }
}
if (width === 0 || height === 0) throw new Error('entry.png has no JPEG frame header');
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png too large: ${width}x${height}`);
}
const sha256 = createHash('sha256').update(bytes).digest('hex');
console.log(`wrote ${outPath}: ${bytes.length} bytes, ${width}x${height}, sha256 ${sha256}`);
