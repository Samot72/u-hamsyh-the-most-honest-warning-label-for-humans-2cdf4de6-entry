// The Most Honest Warning Label for Humans — entry program.
// Writes the one-line warning label to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), after validating it against the gate:
// UTF-8 text, 1 to 180 characters, a single line, not only whitespace,
// at most 25 words, plain text, no notes or formatting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Adult human inside. Will ignore instructions, lose the charger, and blame the Wi-Fi. Handle with snacks. Batteries not included, patience sold separately.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(message) {
  console.error(`invalid entry: ${message}`);
  process.exit(1);
}

// Gate: one line, 1–180 code points, not blank, at most 25 words,
// plain text only (no control or invisible format characters).
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`length ${chars.length} outside 1–${MAX_CHARS}`);
}
if (!/\S/.test(ENTRY)) fail("entry is blank");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) fail("entry is not one line");
if (ENTRY.split(/\s+/).length > MAX_WORDS) fail("entry exceeds 25 words");
if (/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2060\uFEFF]/.test(ENTRY)) {
  fail("entry contains control or invisible format characters");
}
if (!/[A-Za-z]/.test(ENTRY)) fail("entry contains no letters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Prove the bytes survived the round trip: exact text, exact byte
// length, and no trailing newline or whitespace crept in.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) fail("round-trip mismatch");
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  fail("round-trip byte-length mismatch");
}
if (back !== back.trimEnd()) fail("entry has trailing whitespace");
console.log(`wrote ${outPath} (${chars.length} characters, ${ENTRY.split(/\s+/).length} words)`);
console.log(ENTRY);
