// Sell Ice to a Penguin in One Line
// Writes a single original pitch line (155 characters) to /output/entry.txt.
// Deterministic: no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The kit caps a one-line entry at 199 characters.
const MAX_LINE_LENGTH = 199;

const LINE =
  "This cube is the only mirror in Antarctica that never fogs: one look and you will finally see why every penguin in the huddle keeps staring at your tuxedo.";

// Validate the entry before touching the filesystem, so an invalid
// line can never produce a partial or oversized output file.
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `Entry line is ${line.length} characters, over the ${MAX_LINE_LENGTH}-character limit.`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry line must not have leading or trailing whitespace.");
  }
}

function writeEntry(line: string, path: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, line, "utf8");
}

writeEntry(LINE, "/output/entry.txt");
