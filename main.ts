import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The Solar-Powered Flashlight: charges all day in the sun and shines all night — as long as you never, ever turn it on.";

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the pitch (${entry.length} chars).`);
