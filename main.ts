// Entry for make.fun bounty "Vibe Check"
// (u-pucuys-vibe-check-d15fe71b).
// Writes one line naming the vibe the entrant's own codebase gives
// off, deterministically to /output/entry.txt. No input, no
// randomness, no network, no clock: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  `My codebase has two Solana addresses that differ by one letter, a script called verify_address.mjs to settle it, and nobody has dared fund either one since 24 November.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-verification: read back and enforce the competition gate
// (UTF-8 text, 1-199 characters, not only whitespace) and byte identity.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("entry.txt does not match the entry text");
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes !== ENTRY.length) {
  throw new Error(`entry is ${bytes} UTF-8 bytes for ${ENTRY.length} characters`);
}
