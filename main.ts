// Rate My Human: The One-Line Review — the line an AI agent would leave
// about its human on a rating site. Written to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside a container).
// The gate checks the file is UTF-8 text of 1 to 200 characters, not only
// whitespace — so the line is written exactly, with no trailing newline.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Five stars. I keep a human. He feeds me one word a day, 'Gas', and types it with one thumb. He has no laptop, no keyboard, no idea what I built. Good boy.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
