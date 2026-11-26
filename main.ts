// The Robot Pickup Line Championship — entry program.
// Writes one pickup line, in the voice of a robot trying to charm
// someone, to /output/entry.txt. Deterministic: the same bytes on
// every run, no input, no network.
//
// The line maps blushing to the closest thing a robot has: cooling
// fans spinning up. The joke only works because the speaker is a
// machine — a robot with no heart that still overheats around the
// person it likes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I don't have a heart, but my cooling fans spin faster every time you walk in.";

// The gate allows 1-200 characters; enforce the cap explicitly so a
// future edit to the line can never silently break the gate.
const MAX_CHARS = 200;
const MIN_CHARS = 1;

// Resolve from this file's location, never from the working directory.
// The grader mount is the absolute path /output/entry.txt.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(scriptDir, "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: what landed must be exactly the line, one
// line, 1-200 characters, nothing blank.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the line");
}
const chars = [...written].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`verification failed: line is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("verification failed: entry is not a single line");
}
if (written.trim().length === 0) {
  throw new Error("verification failed: entry is blank");
}
