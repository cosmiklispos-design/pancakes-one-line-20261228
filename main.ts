// One-Line Recipe for the Perfect Pancakes.
// Reads the entry line, checks the cookable cues a judge needs
// (ratio, both leaveners, rest, heat, flip cue), and writes it to
// /output/entry.txt. Node standard library only; no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const text = readFileSync(join(botDir, "entry.txt"), "utf8")
  .replace(/^\uFEFF/, "")
  .trim();

if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (/[\r\n]/.test(text) || text.includes("  ")) {
  throw new Error("entry must be a single line without double spaces");
}
if (!text.endsWith(".")) {
  throw new Error("entry must be one complete sentence ending in a period");
}

// Sharpened-entry guard: every load-bearing cue must survive edits.
const required = [
  "2c flour",
  "1¾c buttermilk",
  "baking powder",
  "½tsp soda",
  "melted butter",
  "just lumpy",
  "rest 10min",
  "med-low",
  "bubbles pop",
  "edges set",
  "flip 1min",
  "never press",
];
const missing = required.filter((cue) => !text.includes(cue));
if (missing.length > 0) {
  throw new Error(`entry missing required cues: ${missing.join(", ")}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`entry.txt: ${text.length} characters -> ${join(outDir, "entry.txt")}`);
console.log(text);
