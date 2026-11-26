import { mkdirSync, writeFileSync } from "node:fs";

// One funny line: setup promises a smarter assistant, the punchline
// delivers the most annoying human habit instead — one beat, laugh
// lands on the last words.
const line =
  "I told my AI assistant to act more human. Now it leaves me on read.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
