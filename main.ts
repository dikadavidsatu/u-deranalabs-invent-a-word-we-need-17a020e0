// cringecho — a make.fun entry for "Invent a Word We Need"
// (u-deranalabs-invent-a-word-we-need-17a020e0)
//
// The program writes one text to /output/entry.txt: a single invented
// English word together with its one-line definition, no more than
// 140 characters, exactly as the competition's gate requires.
//
// The word:
//   Cringecho — the echo of an embarrassing thing you said, still
//   replaying in your head hours later.
//
// Why this word fills a real gap: everyone knows the 2 a.m. replay of
// a remark that landed wrong — the wince, the rewind, the wish to
// unsay it — yet English has no single word for that echo. "Cringe"
// names the flinch; "echo" names how it keeps coming back. Put
// together they sound like a word English could have grown on its
// own: sayable, spellable, and memorable after one hearing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The coinage, as a dictionary headword.
const WORD = "Cringecho";
const PART_OF_SPEECH = "n.";

// The definition: one clear line, exact and self-contained, so the
// meaning lands in a single reading with no second sentence and no
// example needed.
const DEFINITION =
  "the echo of an embarrassing thing you said, still replaying in your head hours later.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

function buildEntry(): string {
  return `${WORD} (${PART_OF_SPEECH}) \u2014 ${DEFINITION}`;
}

function main(): void {
  const entry = buildEntry();

  // Gate check, run before anything is written: the entry must be
  // non-empty, non-blank, and fit inside the 140-character cap.
  const charCount = [...entry].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(
      `entry is ${charCount} characters, outside the 1-${MAX_CHARS} gate`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // The entry is one line by definition: a word plus one line of
  // definition. Any newline here would mean the parts were misbuilt.
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The headword must be a single word: no spaces inside it.
  if (WORD.includes(" ")) {
    throw new Error("headword must be a single word");
  }
  // UTF-8 round-trip: what we write must be exactly what we built.
  if (Buffer.from(entry, "utf8").toString("utf8") !== entry) {
    throw new Error("entry is not clean UTF-8 text");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");

  console.log(`wrote ${charCount} characters to ${OUTPUT_PATH}`);
  console.log(entry);
}

main();
