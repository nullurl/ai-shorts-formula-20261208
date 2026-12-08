import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A compact, repeatable formula for AI Shorts (<=60s), applied beat by
// beat to "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
// Gate: /output/entry.txt must be 1-280 chars of UTF-8 text.
const ENTRY =
  "HOOK 0-2s alarm CU+VO 'My AI traded overnight—win?' Loop=balance. " +
  "CAPS word-by-word bold $/time yellow low-center. " +
  "BEATS 2-8 02:00 buy; 8-14 03:30 sell; 14-20 05:00 glitch; 20-26 loss; 26-30 balance+Q? " +
  "REHOOK 8s/20s. TOOLS CapCut+11Labs 9:16 1080p30. " +
  "SERIES same locks, new Q/day";

mkdirSync("/output", { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars (must be 1-280)`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
