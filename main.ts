// One-Shot TypeScript Prompt Formula
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: a reusable prompt formula a developer pastes to an AI coding agent
// to ship a clean, zero-bug TypeScript app in one shot.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Act as a senior TypeScript engineer. Build [APP] using [STACK], in one complete pass. No stubs, no TODOs, no placeholders left in the code.\n" +
  "\n" +
  "Non-negotiable: strict mode on; no `any`, no `as any`, no @ts-ignore; every error handled explicitly, no silent catch, no unhandled rejection; every public function covered by a test; `npm run build` and `npm run lint` pass with zero errors and zero warnings.\n" +
  "\n" +
  "Before you call it shipped, verify it yourself: run build, lint and tests; fix every failure and re-run until all three are green. Then report the exact commands, their exit codes and the passing test count. If any gate fails, the app is not shipped.\n" +
  "\n" +
  "Swap [STACK] for any stack; the gates never change.";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
