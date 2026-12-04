// Bitcoin prediction for tomorrow — writes the call to the entry file.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR and defaults to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// The prediction, with the invalidation level spelled out.
const entry =
  "Bitcoin closes 6 December 2026 at $52,400. After the 4 December crash from ~$59,000 to a $50,855 low, the sell-off looks exhausted: oversold bounce, buyers defending $50,000. Wrong if it breaks $50,000 — then $48,000 follows fast.";

if (entry.length === 0) {
  throw new Error("entry text is empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(`entry text is ${entry.length} characters, over the ${MAX_CHARS} limit`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

// Read the file back and confirm it matches byte for byte.
const written = readFileSync(entryPath, "utf8");
if (written !== entry) {
  throw new Error("read-back check failed: file contents differ from entry text");
}

console.log(`Wrote ${entry.length} characters to ${entryPath}`);
