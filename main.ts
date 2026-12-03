import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The fixed review line for this entry. It is a single-sentence
// product review of adulthood, written exactly as decided.
const REVIEW =
  '1/5 stars: Terrible subscription model, zero customer support, and the "free trial" of childhood ended without my consent.';

const OUTPUT_PATH = "/output/entry.txt";
const MAX_WORDS = 25;
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

function countSentenceEnders(text: string): number {
  const matches = text.match(/[.!?]/g);
  return matches === null ? 0 : matches.length;
}

function assertValid(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must stay on a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `review has ${text.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  const words = countWords(text);
  if (words === 0) {
    throw new Error("review must not be empty");
  }
  if (words > MAX_WORDS) {
    throw new Error(`review has ${words} words, over the ${MAX_WORDS} word limit`);
  }
  // The rating prefix "1/5" carries no sentence ender, so a true
  // one-sentence review ends with exactly one terminator.
  if (countSentenceEnders(text) !== 1 || !text.endsWith(".")) {
    throw new Error("review must be exactly one sentence ending in a period");
  }
}

function main(): void {
  assertValid(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  const summary = `${countWords(REVIEW)} words, ${REVIEW.length} characters`;
  console.log(`wrote ${OUTPUT_PATH}: ${summary}`);
}

main();
