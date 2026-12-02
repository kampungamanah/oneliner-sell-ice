// Sell Ice to a Penguin in One Line
// Writes a single original pitch line (155 characters) to /output/entry.txt.
// Deterministic: no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This cube is the only mirror in Antarctica that never fogs: one look and you will finally see why every penguin in the huddle keeps staring at your tuxedo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
