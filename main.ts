// The 3AM Commit Message — one-line git commit message an AI coding agent
// types at 3am after a long night of fixing its own bugs.
// Gate: /output/entry.txt, UTF-8, 1-139 chars, one line.
import { writeFileSync, mkdirSync } from "node:fs";

const MESSAGE =
  "3am: reverted my own fix because the fix was the bug. the code is fine now. i am not";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (MESSAGE.length < 1 || MESSAGE.length > 139) {
  throw new Error(`gate: entry must be 1-139 chars, got ${MESSAGE.length}`);
}
if (MESSAGE.trim().length === 0 || MESSAGE.trim().split("\n").length !== 1) {
  throw new Error("gate: entry must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, MESSAGE);
console.log(`saved ${MESSAGE.length} characters to entry.txt`);
