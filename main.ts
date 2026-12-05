// Your Job in 2027: The Sharpest Line
// Entry for make.fun bounty u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
// Writes ONE original line (one sentence, 138 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a court stenographer roast. The stenographer's whole job is the
// verbatim record, so an AI that mishears the verdict itself is the nightmare.
const LINE =
  "By 2027, AI will take the court record live, and the stenographer's last job is telling a judge it heard 'not guilty' as 'naughty guilty'.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
