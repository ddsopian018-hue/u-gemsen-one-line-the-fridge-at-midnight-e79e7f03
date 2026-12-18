import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* hinge: the cover-up, not the snack — the wrapper goes back in */
const line =
  "At midnight I ate one slice of cheese in the open fridge light, then folded its empty wrapper back into the stack so the package would still feel full to the touch tomorrow.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`line length ${line.length} outside 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
