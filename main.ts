import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 74 characters, written verbatim every run.
// No trailing newline: the file is exactly the line, nothing else.
const LINE =
  "My GPS rerouted me through yesterday, and yesterday wouldn't let me leave.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
