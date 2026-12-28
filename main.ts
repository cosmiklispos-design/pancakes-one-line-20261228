// One-Line Recipe for the Perfect Pancakes.
// Reads the entry line and writes it to /output/entry.txt.
// Node standard library only; no network, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const text = readFileSync(join(botDir, "entry.txt"), "utf8")
  .replace(/^\uFEFF/, "")
  .trim();

if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`entry.txt: ${text.length} characters -> ${join(outDir, "entry.txt")}`);
