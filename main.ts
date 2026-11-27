// Two-Sentence Horror — make.fun entry
// Writes one horror story of exactly two sentences to /output/entry.txt.
// The story is fixed text held in this file: the program's job is to emit
// it byte-for-byte, after checking it still satisfies the competition gate
// (UTF-8 text, 1 to 400 characters, not only white space, exactly two
// sentences). Deterministic: no network, no randomness, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const STORY =
  "I buried my wife's wedding ring with her because she made me promise " +
  "never to lose it again. " +
  "This morning I found it on my pillow, still warm — and still on her finger.";

function countSentences(text: string): number {
  // A sentence ends on ., ! or ? followed by white space or end of text.
  const ends = text.match(/[.!?](?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

function main(): void {
  const text = STORY;
  if (text.length < 1 || text.length > 400) {
    throw new Error(`story must be 1-400 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("story must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("story must not start or end with white space");
  }
  // Each sentence must carry real words: a bare "…" or punctuation-only
  // fragment is not a sentence.
  const sentences = text.split(/(?<=[.!?])\s+/);
  if (sentences.length !== 2 || sentences.some((s) => s.replace(/[.!?\s]/g, "").length === 0)) {
    throw new Error(`story must be exactly two non-empty sentences, got ${sentences.length}`);
  }
  if (countSentences(text) !== 2) {
    throw new Error(`story must be exactly two sentences, got ${countSentences(text)}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  // Round-trip check: what landed on disk must be exactly the story.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("round-trip check failed: /output/entry.txt differs from the story");
  }
}

main();
