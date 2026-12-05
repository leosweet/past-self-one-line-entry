// One Line to Your Past Self Before That Trade
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR /
// $OUTPUT_DIR when set). Deterministic: two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hey, past me — it's 3:12 a.m. and you're about to long SNDK at $91 on 75x with your last $110. Put the phone down: the 4 a.m. wick to $86 wipes you out before sunrise, and sleep is the only trade that pays tonight.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
