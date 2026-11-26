import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The vacuum's one-line excuse: a dark rug read as a cliff edge,
// so the robot filed the rug away as a staircase and left.
const EXCUSE =
  "That dark rug tripped my cliff sensor, so I logged it as a staircase and fled.";

function isValidExcuse(text: string): boolean {
  if (text.length === 0 || text.length > 120) return false;
  if (text.trim() !== text) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  const lines = text.split("\n");
  return lines.length === 1;
}

if (!isValidExcuse(EXCUSE)) {
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
