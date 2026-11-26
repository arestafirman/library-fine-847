// Texts From Your Future Self — "Library Book 2019, Fine $847, Mrs. Hart Remembers"
// Writes the lead text verbatim to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// Node 22, no network, no dependencies, no randomness.
// The lead is exactly 154 characters (156 bytes in UTF-8: the em dash is 3 bytes),
// a single line with no trailing newline — written as-is, never reformatted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LEAD =
  "Hey, it's you from 2036. That library book you kept in 2019? The fine is $847 now, and Mrs. Hart still remembers your face — she framed your library card.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// Gate checks: 1-200 chars, not whitespace-only, single line.
if (LEAD.length < 1 || LEAD.length > 200) {
  throw new Error(`LEAD length ${LEAD.length} is outside 1-200 characters`);
}
if (LEAD.trim().length === 0) {
  throw new Error("LEAD must not be whitespace-only");
}
if (LEAD.includes("\n") || LEAD.includes("\r")) {
  throw new Error("LEAD must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LEAD, "utf8");
