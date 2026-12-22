import { mkdirSync, writeFileSync } from "node:fs";
const entry = "I didn't jam your 47-page thesis at 2 a.m.; I stopped at the conclusion to applaud, and my paper tray is still emotionally unavailable.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
