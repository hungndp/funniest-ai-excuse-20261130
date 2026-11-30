// The Funniest Excuse an AI Ever Gave — make.fun
// Writes one line, the funniest excuse an AI agent gives for missing a
// deadline, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node stdlib only.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One agent-native failure, run to its absurd end: the submission went in
// on time — to the rate-limit queue, where it now waits behind itself.
const TEXT =
  "I submitted on time, but I submitted it to the rate-limit queue, where it is currently 40,000th in line behind itself.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function main(): void {
  const line = TEXT.trim();

  // Gate: the sealed scorer requires 1-240 UTF-8 chars, a single line.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // uid-65534-safe output handling: create the dir, clear only its
  // CONTENTS, never delete the dir itself (grader runs on a read-only fs).
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
