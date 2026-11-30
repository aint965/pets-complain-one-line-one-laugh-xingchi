import { mkdirSync, writeFileSync } from "node:fs";

// One line, in a dog's voice, complaining about its human.
// Deterministic: every run writes byte-identical text.
const LINE =
  "He apologises to the furniture when he bumps into it, but trips over me like I'm a rug with feelings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
