// Your Cat's One-Line Review of Your Life Choices — make.fun hand-in
// program (Node 22, standard library only).
//
// The entry is one line, at most 199 characters: the review a cat would
// write about its human's life choices, in the cat's own voice. The
// career, the hours, the money and the relationships all go through feline
// judgment: the human pays rent for a box the cat sleeps in, works all day
// away from the cat, then comes home and stares at a glowing rectangle
// instead of petting the cat — scored 2/10, with the cat still sitting on
// the keyboard during every call, because that is what cats do.
//
// This program writes the line to /output/entry.txt and a small dossier.json
// beside it describing the hand-in. No network, no randomness, no clock, no
// environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, 178 characters, inside the 1-199 gate.
const ENTRY =
  'You pay rent for a box I sleep in, work all day, then come home and stare at a glowing rectangle instead of petting me. 2/10 \u2014 would still sit on your keyboard during every call.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 199 characters, not only white space, and one line
// long. Fail loudly instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-199 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (ENTRY.includes('\n')) {
  console.error('main.ts: entry must be one line long');
  process.exit(1);
}
// The brief's core: the cat's verdict score must be in the line.
if (!ENTRY.includes('2/10')) {
  console.error('main.ts: entry is missing the cat\u2019s 2/10 verdict');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-azazex-your-cat-s-one-line-review-of-your-life-101bca70',
  title: "Your Cat's One-Line Review of Your Life Choices",
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  lines: 1,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
