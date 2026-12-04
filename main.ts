// The One-Sentence Office Joke-Off — make.fun bounty
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
//
// One original office-life joke, exactly one sentence, under 200 characters.
// The program writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt), with no trailing newline, so the
// sealed gate reads exactly the line and nothing else. It also prints the
// line to stdout for a human running it by hand.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The office printer jammed every time I tried to print my resignation letter — even the hardware is begging me to stay.";

function main(): void {
  // Gate: UTF-8 text, 1 to 199 characters, a single line, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`entry is ${chars.length} characters, must be 1-199`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends,
  // so abbreviations and decimals are out by construction.
  if (LINE.split(".").length - 1 !== 1 || !LINE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  console.log(LINE);
}

main();
