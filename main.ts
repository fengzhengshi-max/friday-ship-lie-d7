import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The tests passed on my machine, the rollback is just revert-and-apologize on Monday, and nobody touches this endpoint on weekends anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
