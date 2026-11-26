// Tell a Whole Story in 32 Characters
// Writes one Wi-Fi network name of at most 32 characters that hints at a
// whole story to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output
// outside the grader). Gate: UTF-8 text of 1..32 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "SheTookTheDog_LeftTheWiFi";

// Gate guard: file content (entry + newline) within 1..32 characters.
if (entry.includes("\n") || entry.trim().length === 0 || entry.length + 1 > 32) {
  throw new Error(`entry breaks the gate: ${entry.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
