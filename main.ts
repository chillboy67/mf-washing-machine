import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Thing Your Washing Machine Would Say: the machine's
// own voice, out of the drum, the spin and the lint trap, under
// 280 characters. The sock rent is the machine's price, and the
// shrinkage is reframed as editing — the machine stays smug.
const entry =
  "I have spun your jeans 4,000 times, eaten one sock per load as rent, and still you blame me for the shrinkage. I am not shrinking your clothes. I am editing them.";

// No trailing newline: the gate counts every character, and the
// line has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
