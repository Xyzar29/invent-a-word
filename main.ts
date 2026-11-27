import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Invent a Word We Need — entry: "draftghost"
// A message typed out in full, then deleted instead of sent: a gap English
// has no word for, named with a compound (draft + ghost) that English could
// plausibly have grown on its own. Sayable, spellable, memorable.
const ENTRY =
  "Draftghost (n.): a message you type out in full, then delete instead of sending.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
// Gate self-check: the sealed scorer only accepts 1-140 characters of
// non-whitespace UTF-8 text, so refuse to write anything that would fail it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the 1-140 char gate (${chars} chars)`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
// Verify-after-write: read the file back and confirm it holds exactly the
// entry we meant to write. A partial or corrupted write must fail loudly
// here instead of shipping a wrong file to the sealed gate scorer.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `written entry does not match ENTRY (${written.length} chars on disk vs ${ENTRY.length} expected)`
  );
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
