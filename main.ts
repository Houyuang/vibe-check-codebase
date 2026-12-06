// vibe-check-codebase — prints the single-line entry verbatim.
// Node standard library only: node:fs, node:path, node:url.
// No network access, no dependencies, no arguments.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve entry.txt relative to this file, not the caller's cwd,
// so `node main.ts` works from any working directory.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

if (!existsSync(entryPath)) {
  console.error(`error: entry.txt is missing (expected at ${entryPath})`);
  process.exit(1);
}

let data: Buffer;
try {
  data = readFileSync(entryPath);
} catch (err) {
  console.error(`error: could not read entry.txt: ${(err as Error).message}`);
  process.exit(1);
}

if (data.length === 0) {
  console.error("error: entry.txt is empty; the entry must be one non-empty line");
  process.exit(1);
}

// Write the exact bytes (including the trailing newline) — no reformatting.
process.stdout.write(data);
