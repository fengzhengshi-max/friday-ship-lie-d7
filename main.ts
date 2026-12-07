import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tests passed on my machine, rollback is 'revert and blame Monday', and nobody uses this endpoint on weekends — ship it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
