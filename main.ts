// Two Hours Late, One Perfect Excuse — one text to the boss after
// oversleeping by two hours. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry boss, just woke two hours late. My pillow negotiated 'five more minutes': renewed 24 times. Sprinting in now, still unshowered.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-180 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 180) throw new Error(`gate: ${chars} chars, need 1-179`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: under 25 words.
  const words = text.trim().split(/\s+/).length;
  if (words >= 25) throw new Error(`brief: ${words} words, need under 25`);
  // The joke's arithmetic must hold: 24 renewals of five minutes is the
  // full two hours the sender overslept.
  if (24 * 5 !== 120) throw new Error("snooze maths does not add up to two hours");
  const required = [
    "Sorry boss",
    "two hours late",
    "five more minutes",
    "renewed 24 times",
    "Sprinting in now",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
