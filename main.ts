// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes a single razor-sharp excuse line (<= 200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have to miss this one — my calendar just scheduled a meeting about why I keep missing meetings, and attendance is mandatory.";

if (line.length > 200) throw new Error(`excuse is ${line.length} chars, over the 200-char limit`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
