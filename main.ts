// The GPS Has No Idea Where You Are — entry program.
// Writes one joke line (1-200 characters) to /output/entry.txt: a single
// line of dialogue spoken by a GPS unit to a driver who is completely lost.
// The joke lives in the situation and the machine's cheerful confidence:
// the GPS is not confused — it has confidently delivered the driver to a
// cornfield and saved it as Home.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have arrived at your destination: a cornfield. I have saved it as Home. Please water the corn.";

// The sealed scorer only accepts 1-200 characters of non-whitespace text
// on exactly one line. Validate before writing so a bad line fails loudly
// here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
