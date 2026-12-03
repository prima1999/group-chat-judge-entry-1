import { mkdirSync, writeFileSync } from "node:fs";
const opener = "The Other Member";
const middle = "Is Grading";
const closer = "This Chat";
const parts = [opener, middle, closer];
const title = parts.join(" ").trim();
const limit = 70 + 70;
if (title.length > limit) {
  throw new Error("chat name too long");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", title + "\n", "utf8");
console.log(title.length + " chars: " + title);
