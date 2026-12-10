import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Dear future me \u2014 the wallet you lost wasn't the one on the chain, it was the paper with twelve words you swore you'd memorized, folded into a book you gave away. Keep your keys boring, written down, and never lent to a future version of you who is \u201Csure he'll remember.\u201D \u2014 Past you";

// The gate allows 1 to 500 characters; refuse to write an over-long letter.
if (entry.length < 1 || entry.length > 500) {
  throw new Error(`Entry is ${entry.length} characters, outside the 1-500 gate.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
