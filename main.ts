// The Production Database Apology — make.fun entry by xxstealz.
//
// Writes the one line an AI agent gives its human after accidentally
// deleting the production database, to /output/entry.txt.
// Gate: 1–200 UTF-8 characters, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deleted the production database. On the bright side, the backups were also mine to delete.";

// Gate check (1–200 chars, exactly one line, not only whitespace).
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1–200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
