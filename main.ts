// Madam Moiselle perfume — DIY "inspired by" recipe entry.
// Writes one short recipe (<=280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Madam Moiselle, 30ml alcohol. Top: bergamot 6, orange 4, mandarin 3, orange blossom 2. " +
  "Heart: Turkish rose 3, jasmine 3, ylang-ylang 2, mimosa 2. " +
  "Base: patchouli 2, vetiver 2, tonka 1, vanilla 1, opoponax 1, white musk 1. " +
  "Macerate 6wk; chill-filter. Patch-test; never ingest.";

const outTarget = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outTarget.endsWith(".txt") ? outTarget : join(outTarget, "entry.txt");

// The sealed scorer counts every character; no trailing newline is added.
if (ENTRY !== ENTRY.trim()) throw new Error("entry has leading/trailing whitespace");

// Validate before writing: non-empty, within the 1-280 char gate, UTF-8 round-trip.
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280 chars`);
}
const encoded = Buffer.from(ENTRY, "utf8");
if (encoded.toString("utf8") !== ENTRY) throw new Error("UTF-8 round-trip failed");

mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, encoded);

// Assert read-back byte-identity.
const readBack = readFileSync(outPath);
if (!readBack.equals(encoded)) throw new Error("read-back mismatch");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
