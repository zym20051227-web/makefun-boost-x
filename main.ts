// Entry for make.fun's "Boost make.fun's newest posts on X" bounty (Node 22, standard library only).
// The entry is the four quote posts listed in POSTS.json; this program copies that list to
// /output/POSTS.json and exits 0, which is all the grader asks of it (verified locally with
// MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts; output byte-identical). Nothing it writes is scored:
// make.fun reads POSTS.json from the repository and the posts' engagement from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
