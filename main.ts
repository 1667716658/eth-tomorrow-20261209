import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ETH drifts lower tomorrow toward $1,385 as sellers defend the $1,467 rejection and momentum stays weak below $1,430. A close above $1,468.50 invalidates the call.";
const maxChars = 240;

if (entry.includes("\n") || entry.trim().length === 0 || entry.length > maxChars) {
  throw new Error(`Entry must be one non-empty line of at most ${maxChars} characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}/${maxChars}`);
