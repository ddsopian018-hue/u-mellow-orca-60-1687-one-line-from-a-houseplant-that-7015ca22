import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* At Peace With How This Ends — the 47th reminder */
const line =
  "Your plant app sent its 47th 'water me' reminder on Tuesday; I've read every one over your shoulder, and I'm at peace with how this ends.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
