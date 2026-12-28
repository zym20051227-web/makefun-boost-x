// Entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261227-2000), Node 22, standard library only.
//
// The entry itself is the four quote posts listed in POSTS.json, each
// quoting a different recent @makefunai post. This program's only job
// is to copy POSTS.json from the repository root to the output
// directory and exit 0; the house reads POSTS.json from the repository
// and the posts' counts from X, so nothing written here is scored.
//
// Each quoted make.fun post was also liked from the posting account.
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for the
// grader's /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
