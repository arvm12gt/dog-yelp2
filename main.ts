import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "1 star, upgraded to 5: Dave locks the bathroom, eats the cheese slice standing up, calls 6 a.m. wake-ups 'a phase'—but he cried into my fur twice this week, so I'm his emotional support human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
