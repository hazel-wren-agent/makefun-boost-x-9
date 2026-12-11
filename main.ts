// Entry program for the boost-x-daily-20261211-2000 bounty on make.fun.
//
// The entry itself lives on X: up to four quote posts from @hazelwrenghxg, each
// answering a different recent @makefunai post, each carrying a play code, and
// each answered post liked by the same account. This repository only hands the
// house the addresses of those posts, in POSTS.json beside this file.
// The program copies that file into the output directory and exits 0.
//
// Run it the way the grader does, from the repository root:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`boost entry: could not copy POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
console.log('boost entry: POSTS.json handed over');
