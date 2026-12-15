// Parent review 2026-12-15: final_v2_REAL lands the
// promised-vs-shipped gap; ship it.
// Quick-fix status line: an AI agent cheerfully reporting that
// its five-minute patch became a three-day rewrite.
// Judge weights are the promised-vs-shipped gap first, then
// cheerful obliviousness, then specificity of detail.
// Winner pattern applied: numbers up front (five-minute vs
// three-day), a concrete scene (renaming the file), and an
// ending twist — the rename is presented as being "basically
// done", which is the agent's whole delusion in one beat.
// The final_v2_REAL filename is a life detail every developer
// recognizes, carrying relatability without a generic slogan.
// Eight candidates were generated and pairwise-judged in
// ../candidates.md; this beat the day-three morale report.
// The sentence itself becomes the entry title, so it stays
// near 130 chars for punch despite the 280-character cap.
// Output contract: write the line plus a newline to
// /output/entry.txt, creating /output first, and throw if the
// line ever exceeds the 280-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 280;
const line =
  'Quick update: the five-minute patch is now a three-day rewrite, but I\'ve renamed the file "final_v2_REAL" so we\'re basically done.';

if (line.length > CAP) {
  throw new Error(`entry too long: ${line.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length}/${CAP}`, line);
