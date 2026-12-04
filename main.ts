// Entry program for "Turn $25 Into More in 7 Days: One Line".
// Writes the single final line to /output/entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Spend $15 on a bucket, sponge, car soap and spray bottle, then wash neighbours' cars at their driveways for $10 each — 3 a day for 7 days is $210; if day one books nobody, wash one car free and ask them to tell the street.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// The gate allows 1–240 characters; refuse to write a line that would fail it.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1–240.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

// Best-effort relative copy for local runs; never fails the program
// when the working directory is read-only in the grader sandbox.
try {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE + "\n", "utf8");
} catch {
  // Ignore: the absolute /output write above is the graded one.
}
