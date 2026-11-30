import { mkdirSync, writeFileSync } from "node:fs";

// One line, in a dog's voice, complaining about its human.
// Deterministic: every run writes byte-identical text.
const LINE =
  "He apologises to the furniture when he bumps into it, but trips over me like I'm a rug with feelings.";

// Self-check against the competition gate before writing anything:
// the output must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and exactly one line. Fail loudly instead of writing
// an entry the gate would refuse.
const characters = [...LINE];
if (characters.length < 1 || characters.length > 140) {
  throw new Error(
    `entry line must be 1-140 characters, got ${characters.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
