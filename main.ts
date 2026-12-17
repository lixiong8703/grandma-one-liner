// Entry point: writes the grandma one-liner byte-exact to
// /output/entry.txt (UTF-8, no trailing newline) and echoes it.
// Node 22.18+, no dependencies. Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { ENTRY, validateEntry } from "./entry.ts";

function main(): void {
  const line = validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(line);
}

main();
