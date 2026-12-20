// The excuse: remembered at 3 a.m., then avoidance did the rest.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't forget your birthday — I remembered it at 3 a.m., felt guilty, and have been avoiding you since so I wouldn't have to admit the 3 a.m. part.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
