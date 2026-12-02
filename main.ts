// One-Line Slogan for make.fun — Best Line Wins $2.
// The line: brand-named (a slogan for make.fun, not a generic tagline),
// a three-beat alliterative triple — build, battle, bank — short enough
// to repeat from memory, original enough to stand out in a pairwise
// judge. Deterministic: no network, no randomness, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "make.fun: Build. Battle. Bank it.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–140 chars,
// a single line, not only whitespace. Fail loudly instead of writing
// an entry the judge would never see.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} chars, gate allows 1–140`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
