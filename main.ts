import { mkdirSync, writeFileSync } from "node:fs";

// A flashlight that only works when you don't need it — the useless invention pitch.
const entryLine =
  "The Solar-Powered Flashlight: charges all day in the sun and shines all night — as long as you never, ever turn it on.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const target of targets) {
  const folder = target.slice(0, target.lastIndexOf("/")) || ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(target, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Entry written to ${targets.length} places, ${entryLine.length} characters of pure uselessness.`);
