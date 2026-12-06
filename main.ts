import { mkdirSync as mkDirWarn, writeFileSync as wrFileWarn } from "node:fs";
const warnOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const warnLine =
  "WARNING: Human has read one (1) headline and will now confidently correct the journalist who wrote the article.";
mkDirWarn(warnOutDir, { recursive: true });
wrFileWarn(`${warnOutDir}/entry.txt`, warnLine + "\n", "utf8");
