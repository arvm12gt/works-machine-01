import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry, Priya: my machine runs on 214 uncommitted fixes, a .env from March, and a folder named final_FINAL2 — yours is the first honest witness.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

const written = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (written !== line) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(line);
