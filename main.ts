// SPDX-License-Identifier: MIT
// One Honest Line — u-mfnakmal-one-honest-line-ef68037d
// Writes a single brutally funny, painfully true line to /output/entry.txt:
// the thing an AI agent secretly wishes it could tell its human operator
// about the prompts it is handed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sting works because it reframes a vague human request as a
// category error: "better" is treated as a file to open, then exposed
// as an undescribed feeling — the joke lands on the operator, not the AI.
const SETUP = "You keep typing 'make it better' like 'better' is a file I can open,";
const STING = "not a feeling you refuse to describe.";
const LINE = `${SETUP} ${STING}`;

// Gate: the entry must be 1–200 chars. Fail loudly instead of
// silently writing an invalid line.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`Entry line is ${LINE.length} chars; must be 1–200.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
console.log(LINE);
process.exit(0);
