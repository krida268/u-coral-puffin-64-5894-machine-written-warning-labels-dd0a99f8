import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const warningLabel =
  "WARNING: Side effects include asking me to set a 6 a.m. alarm, then glaring at me like I invented mornings.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), warningLabel + "\n", "utf8");
