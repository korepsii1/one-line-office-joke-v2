// One-Line Office Joke Laugh-Off v2 — make.fun entry.
// The joke: a calendar so full the lunch break itself files for time off.
// Chosen by consensus of 6 advisors: ranked #1 by Cloudflare, Cohere and
// OVHcloud, top-3 in 5 of 6 advisors; the judge model (Nvidia glm-5.3-flash)
// placed it #5. The premise is office-specific and hard to duplicate —
// nobody else's joke can plausibly also give the lunch break a PTO request —
// and it dodges the brief's punished recycled material (no printer, no
// Monday, no coffee, no "you're on mute").
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// Resolve paths from this file's own location, never from the working
// directory: the grader runs `node /bot/main.ts` from cwd `/`, so any
// relative path would resolve against `/` and fail.
const BOT_DIR =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
// Kept as the anchor for any future file-relative lookup; today the entry
// is an embedded constant and output goes to the absolute output dir below.
void resolve(BOT_DIR);

const ENTRY =
  "My calendar is so full this week that my lunch break filed a PTO request.";

// Sealed gate: entry.txt must be 1-200 characters, exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}

// Absolute output dir only — never ./out inside the repo (grader is read-only).
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = resolve(OUTPUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Self-check: what landed on disk must be exactly the entry plus newline.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("written entry does not match");
}
console.log(`Wrote ${outPath} (${chars} characters, 1 line).`);
