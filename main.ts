import fs from "node:fs";

const entry = "Unpaused";

// Validation guard: the gate requires /output/entry.txt to be UTF-8 text of
// 1-16 characters, not only whitespace. Fail loudly here instead of writing
// a file the scorer would mark invalid. "Unpaused" is 8 characters: one
// word, no spaces, well inside the 1-16 cap. It is the weekend unpausing:
// the pause button lifts and the week resumes, which is exactly Monday.
if (!entry || entry.trim().length === 0 || entry.length > 16 || /\s/.test(entry)) {
  throw new Error("entry out of bounds: must be a single word of 1-16 non-whitespace characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars): ${entry}`);
