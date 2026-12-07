// Quantum One-Liner Sprint — one line, spoken by a quantum computer.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I never climb over barriers; sometimes I just turn up on the other side and pretend that was the plan.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Line must not be whitespace only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
console.log(line.length);
