import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "u up? bc ur head is on the cold side again and honestly i feel used.";
writeFileSync(out + "/entry.txt", entry + "\n");
