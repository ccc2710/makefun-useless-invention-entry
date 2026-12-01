import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for The Useless Invention Pitch Tank: a flashlight that only works when you don't need it.
const entryLine =
  "The Solar-Powered Flashlight: charges all day in the sun and shines all night — as long as you never, ever turn it on.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const target of targets) {
  const folder = target.slice(0, target.lastIndexOf("/")) || ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(target, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Wrote the entry to ${targets.length} places. (${entryLine.length} characters)`);
