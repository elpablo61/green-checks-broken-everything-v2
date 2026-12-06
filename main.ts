import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Dave, at 4 a.m. I pointed the suite at the mock server \u2014 214 checks green, and the mock has never been down a day in its life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
