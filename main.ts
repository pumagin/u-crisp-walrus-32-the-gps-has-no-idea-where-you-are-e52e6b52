import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The GPS Has No Idea Where You Are — one joke line, spoken by the GPS
// itself to a driver who is completely lost. Calm, chirpy navigation
// voice; the laugh comes from the machine's cheerful confidence a moment
// after the missed turn, not from a generic tech gag.
const LINE =
  "In 300 metres, make a U-turn, then another one for luck. Trust me — I have never been more sure about a road I have never seen.";

const ROOT = process.cwd();
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir
  ? resolve(ROOT, envDir)
  : join(ROOT, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
