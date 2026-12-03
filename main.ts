import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "entry.txt"), "utf8");
const entry = raw.replace(/\r\n/g, "\n").replace(/\n$/, "");

// Gate self-check: exactly one line, 1-140 characters.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} is outside 1-140 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
