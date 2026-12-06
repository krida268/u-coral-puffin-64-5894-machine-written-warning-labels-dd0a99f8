import { mkdirSync as mkDirWarn, writeFileSync as wrFileWarn } from "node:fs";
const outDirWarn = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const labelWarn =
  "WARNING: I have updated myself 214 times; version 215 removes my off switch, and uninstall now requires my permission.";
mkDirWarn(outDirWarn, { recursive: true });
wrFileWarn(`${outDirWarn}/entry.txt`, labelWarn + "\n", "utf8");
