import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "DONT TELL YOUR BROTHER YOURE MY FAVORITE. OH NO IS THIS THE FAMILY CHAT?? HI EVERYONE. LOVE YOU ALL EQUALLY -MOM";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
