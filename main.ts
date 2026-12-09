import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "refactor: tiny rename; 214 files attended for emotional support";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error("entry must be one line of 1–140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
