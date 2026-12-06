// Your Job in 2027: The Sharpest Line
// Writes a single sharp line about what AI does to work by 2027
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 the job ad demands five years of experience with a tool released five months ago, and the AI applying has it.";

function validateLine(line: string): void {
  // Mirror the sealed scorer's gate: UTF-8 text, 1-140 characters,
  // not only white space, a single line with no second sentence.
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  chmodSync(outPath, 0o644);
}

main();
