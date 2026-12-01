// solana-one-liner-20261201: validates the one-line Solana pitch and writes it
// to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-200 Unicode code points; pitch the network itself, never a coin or price.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const ENTRY =
  "On Solana, sending money across the world costs less than a cent and lands before your coffee cools.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// Copy that will be read aloud must be clean: no doubled spaces.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/Solana/i.test(ENTRY)) {
  throw new Error("entry should pitch Solana by name");
}
if (/\b(price|pump|moon|invest|returns?)\b/i.test(ENTRY)) {
  throw new Error("entry must not pitch a coin, a price or a return");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
