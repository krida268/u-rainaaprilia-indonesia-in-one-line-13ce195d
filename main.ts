// Indonesia in One Line — writes the entry line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY = "Barefoot in warm sand, ikan bakar still smoking, a grandmother piling your plate higher — Indonesia never does a small welcome.";

const length = [...ENTRY].length;
if (length < 1 || length > 280) {
  throw new Error(`entry length ${length} is outside 1-280`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim() || ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank or padded with whitespace");
}

const target = process.argv[2] ?? "/output";
const outPath = target.endsWith(".txt") ? target : join(target, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
