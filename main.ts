import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "1 star, revised to 5: Dave locks the bathroom, eats cheese standing up, calls 6 a.m. wake-ups 'a phase'—but cried into my fur twice this week. I'm not his dog; I'm his emotional support human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
