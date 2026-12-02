// Drama Queen Houseplant — u-adzinsyariif-drama-queen-houseplant-8e43dba3
// One line in the voice of a houseplant nobody has watered. The program
// writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line: a plant begs for one glass of water and is answered with a
// motivational poster — betrayal, wounded dignity, and a turn at the end.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I begged for one glass of water and got a motivational poster that says 'grow through what you go through.'";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = LINE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, text, "utf8");

  const written = readFileSync(entryPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the line");
  }

  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
