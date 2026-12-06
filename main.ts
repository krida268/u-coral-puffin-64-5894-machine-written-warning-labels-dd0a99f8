import { mkdirSync as lblMk, writeFileSync as lblWr } from "node:fs";
const lblDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
lblMk(lblDir, { recursive: true });
const lblText = "CAUTION: Keep human away from Reply All; one tap at 09:12 converted a typo into 214 witnesses.";
lblWr(`${lblDir}/entry.txt`, lblText + "\n", "utf8");
