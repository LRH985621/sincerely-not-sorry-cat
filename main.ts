import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "I'm sorry the coffee is on the keyboard, but I sat on it first and the cup was in my spot, so the cup had to go.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", APOLOGY, "utf8");
}

main();
