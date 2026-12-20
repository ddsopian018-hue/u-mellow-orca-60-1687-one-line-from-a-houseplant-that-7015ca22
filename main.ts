/* At Peace With How This Ends — hinge: 47 ignored 'water me' reminders read over the owner's shoulder, ending in quiet acceptance rather than anger. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your plant app sent its 47th 'water me' reminder on Tuesday; I've read every one over your shoulder, and I'm at peace with how this ends.";

/* Output goes wherever the grader points MAKEFUN_OUTPUT_DIR. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
