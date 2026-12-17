import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Smart fridge, 2 AM: 'Third visit tonight. The cheese has not changed. Your standards, however, have. Shall I dim the light so we both feel better?'";

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), text + "\n", "utf8");
