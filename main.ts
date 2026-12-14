// SPDX-License-Identifier: MIT
// One oversleeping excuse, written exactly as judged. The setup is a
// vampire's guest coffin; the trap is a lid that only opens from the
// outside; the punch is the hour its owner keeps. Nothing after
// "sunset" explains the joke, because the lid already did.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I overslept in a vampire's guest coffin; the lid only opens from outside, at sunset.";

// Gate check before writing: UTF-8 text, 1-120 characters, one line.
const characters = [...line].length;
if (characters < 1 || characters > 120) {
  throw new Error(`entry is ${characters} characters, outside 1-120`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// Report the size too: on an exact rate tie, fewer bytes place first.
console.log(`${line} (${Buffer.byteLength(line, "utf8")} bytes)`);
