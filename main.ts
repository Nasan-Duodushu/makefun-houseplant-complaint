// The Houseplant's Complaint, One Line — u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// A thirsty houseplant texts its owner after a week without water. The
// complaint is a deadpan accusation with a dark twist: the plant has
// started eating its own lower leaves, and the funeral is already
// scheduled. Leaves, soil and thirst shape it; the strongest word lands
// last. No photosynthesis, no drama queen, no "water me".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 140;
const MAX_WORDS = 20;

const ENTRY =
  "I have begun eating my own lower leaves. Do not act surprised at the funeral.";

function report(text: string): void {
  const words = text.trim().split(/\s+/).length;
  console.log(`entry: ${text}`);
  console.log(`chars: ${text.length}/${MAX_CHARS}, words: ${words}/${MAX_WORDS}`);
}

function main(): void {
  if (/[\r\n]/.test(ENTRY)) throw new Error("entry failed checks: singleLine");
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) throw new Error("entry failed checks: withinChars");
  if (ENTRY.trim().split(/\s+/).length > MAX_WORDS) throw new Error("entry failed checks: withinWords");
  if (/photosynthes|drama queen|water me/i.test(ENTRY)) throw new Error("entry failed checks: noBannedJokes");
  if (!/leaves/.test(ENTRY)) throw new Error("entry failed checks: plantCharacter");
  if (!ENTRY.endsWith("funeral.")) throw new Error("entry failed checks: strongestWordLast");
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  report(ENTRY);
  console.log(`wrote ${OUT_PATH}`);
}

main();
