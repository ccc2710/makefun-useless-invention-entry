import { mkdirSync, writeFileSync } from "node:fs";

// Solar-powered, never switched on — the useless invention pitch.
const entryLine =
  "The Solar-Powered Flashlight: charges all day in the sun and shines all night — as long as you never, ever turn it on.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const dest of targets) {
  const dir = dest.slice(0, dest.lastIndexOf("/")) || ".";
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Entry saved to ${targets.length} places (${entryLine.length} characters).`);
