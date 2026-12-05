// Indonesia in One Line — make.fun bounty entry.
//
// Writes a single vivid sentence promoting Indonesia to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// where the sealed scorer checks it is 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 271 characters: a full day in Indonesia, from a
// volcanic sunrise to a beachside night, ending on the feeling.
const LINE =
  "Wake up to sunrise over Mount Bromo's sea of mist, swim with manta rays off Komodo by noon, and end the day barefoot on a Bali beach eating satay off the grill while gamelan drifts through the warm night — Indonesia isn't a trip, it's where life finally feels wide awake.";

if (LINE.length > 280) {
  throw new Error(`Line is ${LINE.length} characters, over the 280 limit`);
}

// Exactly one sentence: a sentence-ending mark only counts when it is
// followed by whitespace or the end of the line, so abbreviations and
// decimals inside the line cannot miscount it.
const sentences = LINE.match(/[.!?](?:\s|$)/g) ?? [];
if (sentences.length !== 1) {
  throw new Error(`Line must be exactly one sentence, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
