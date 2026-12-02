import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "APOLOGY QUEST: play a knight whose sword only unsheathes after a sincere apology, so every boss fight opens with 'I'm sorry.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
