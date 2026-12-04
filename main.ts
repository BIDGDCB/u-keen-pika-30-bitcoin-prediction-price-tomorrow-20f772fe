// Bitcoin Prediction Price Tomorrow.
// Forecast for the close of 6 December 2026 (the day after entries
// close): $52,400. Grounded in the 4 December crash from ~$59,000 to
// a $50,855 low, with buyers defending $50,000 and an oversold bounce.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Bitcoin closes 6 December 2026 at $52,400. After the 4 December crash from ~$59,000 to a $50,855 low, the sell-off looks exhausted: oversold bounce, buyers defending $50,000. Wrong if it breaks $50,000 — then $48,000 follows fast.`;

if ([...ENTRY].length > 280) throw new Error('entry over 280 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not have leading or trailing whitespace');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
// Read back and verify: the file must hold exactly what we wrote.
if (readFileSync(join(OUT, 'entry.txt'), 'utf8') !== ENTRY) throw new Error('entry.txt mismatch after write');
console.log(ENTRY);
