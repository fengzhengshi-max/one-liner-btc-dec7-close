// one-liner-btc-dec7-close: one exact Bitcoin price for the Binance BTC/USDT
// daily close on 7 December, plus one sentence of reasoning. Writes it to /output/entry.txt.
// Price basis (checked 2026-12-06 morning): BTC ~$43,000 on Binance after
// crashing from $52,853 on Dec 3 on the quantum-computing selloff; the
// $42,000 area was tested intraday on Dec 6.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one exact price to the dollar, plus one sentence of reasoning —
// the number follows from the mechanism the sentence names.
const LINE =
  "$42,150 — the $42,000 flush exhausts the forced sellers, and dip buyers defend the round number into the daily close.";

// The gate: 1 to 240 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-240 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
