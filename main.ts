// Entry for "Funniest 'I'm Not a Robot' Proof Wins" (make.fun).
// One sentence, 17 words, printed to stdout. A robot would never
// feel guilty toward a machine — only a human apologizes to one,
// and only a human thanks the machine back for putting up with it.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const proof =
  "I once apologized to a self-checkout machine for scanning too slowly, then thanked it for its patience.";

console.log(proof);

// Also write the same entry to /output/entry.txt so the program
// produces judged work, not just stdout.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), proof + "\n");
