import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "I'm sorry the coffee is on the keyboard, but I sat on it first and the cup was in my spot, so the cup had to go.";

// The competition's gate: a single line of 1-200 characters. Fail loudly
// rather than writing an entry the judge would reject.
if (APOLOGY.length < 1 || APOLOGY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${APOLOGY.length}`);
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", APOLOGY, "utf8");
}

main();
