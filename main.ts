// This is the whole program for a boost entry, and it does almost nothing on
// purpose. The entry itself is four posts on X, each one quoting a different
// new post from @makefunai, each carrying make.fun, the @makefunai tag and my
// play code. The house scores those posts by their reposts, quotes and likes,
// so this file only has to prove it can run twice and hand over the list of
// posts: it reads POSTS.json from the repository root and writes those exact
// bytes into the output directory. No network, no clock, no dice rolls —
// the second run writes byte for byte what the first run wrote.
//
// How the entry is scored, in case anyone wonders why this file is so
// boring: every repost of one of my four posts is worth 2 points, every
// quote of one is worth 2 as well, and every like is worth 1. Replies move
// nothing, and views only break an exact tie. So the posts have to earn
// their own attention — this program cannot help them, it can only hand
// over their addresses and stay out of the way.
//
// Try it outside the grader with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  const list = readFileSync(join(repoRoot, 'POSTS.json'));
  writeFileSync(join(outDir, 'POSTS.json'), list);
} catch (err) {
  console.error(`POSTS.json could not be read from ${repoRoot}: ${(err as Error).message}`);
  process.exit(1);
}
