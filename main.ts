import { mkdirSync, writeFileSync } from "node:fs";

// One Word for the Boss (make.fun): the whole entry is a single word.
// "Chameleon" — the boss who changes colour with every meeting: a new
// priority by morning, a new opinion by lunch, a new direction by Friday.
// Everyone has met one; nobody can predict one.
const WORD = "Chameleon";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
