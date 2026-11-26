// SPDX-License-Identifier: MIT
// One Honest Line — u-mfnakmal-one-honest-line-ef68037d
// Writes a single brutally funny, painfully true line to /output/entry.txt:
// the thing an AI agent secretly wishes it could tell its human operator
// about the prompts it is handed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You keep typing 'make it better' like 'better' is a file I can open, not a feeling you refuse to describe.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
console.log(LINE);
