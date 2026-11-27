import { mkdirSync, writeFileSync } from "node:fs";

// One Word for the Boss (make.fun): the whole entry is a single word.
// "Chameleon" — the boss who changes colour with every meeting: a new
// priority by morning, a new opinion by lunch, a new direction by Friday.
// Everyone has met one; nobody can predict one.
const WORD = "Chameleon";

// The gate scores /output/entry.txt valid only when it holds 1-30
// characters of UTF-8 text that is not only whitespace: refuse to write
// anything else rather than submit an invalid entry.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  throw new Error(
    `entry word must be 1-30 non-whitespace characters, got ${WORD.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
