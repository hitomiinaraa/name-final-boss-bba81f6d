// Dawn light catches on wet ropes while gulls circle the quiet quay.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Marrow Saint", "utf8");
