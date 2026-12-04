// Bitcoin Prediction Price Tomorrow — replacement entry, round 2.
// Writes one short BTC price forecast for the Dec 6, 2026 close to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when testing locally).
// Gate: UTF-8 text, 1-280 characters, not only whitespace.
//
// Forecast grounded in Dec 4, 2026 market data (checked via web search):
// - BTC ~$51,600 at midday Dec 4, after the Dec 3 flush from $59,640 to
//   $50,855 (close $52,853) and a Dec 4 low near $50,000, lowest since Aug 2024.
// - Trigger: US quantum-encryption warnings; $3.66B of positions liquidated.
// - $50,000 held twice (Dec 3 low $50,855, Dec 4 low ~$50,001), so forced
//   selling is spent; the bounce target is the 38.2% retracement of the
//   $59,600 -> $50,000 drop: $50,000 + 0.382 * $9,600 = $53,667, rounded to
//   $53,700. ETF outflows ($870.9M on Dec 3) cap the bounce below $55,150,
//   the broken Nov 21 low now acting as resistance.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes Dec 6 at $53,700. Quantum panic flushed BTC from $59,600 to $50,000, liquidating $3.66B, but $50k held twice, so forced selling is spent and short-covering lifts it to the 38.2% retracement of the drop. Wrong if a daily close breaks $50,000; then $48,000 opens.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Validate BEFORE writing: a bad entry must never land in /output.
const len = [...ENTRY].length;
if (len < 1 || len > 280 || ENTRY.trim().length === 0) {
  console.error(`entry invalid: ${len} characters (gate needs 1-280)`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${outPath} (${len} characters)`);
