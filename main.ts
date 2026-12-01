// Star Catch entry for make.fun — Node 22, standard library only.
// The entry is the X post itself: this program only copies POST.json from
// the repository into the output directory, where the house reads it.
// Nothing written here is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outDir, 'POST.json');

// Fail loudly if the post file is not valid JSON, so a bad POST.json
// never silently passes through as a copy.
JSON.parse(readFileSync(source, 'utf8'));

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
