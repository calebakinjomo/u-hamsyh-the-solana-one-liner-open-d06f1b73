import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your concert ticket lives on Solana: it can't be copied, can't be faked, and the door scans it in half a second.";

// Defensive guard: the sealed gate requires UTF-8, 1-200 chars, a single
// line, and no trailing newline. Fail loudly instead of writing bad output.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 char gate`);
}
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be a single line with no leading/trailing whitespace");
}
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry must be pure ASCII (1 byte per char)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
