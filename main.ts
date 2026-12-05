// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const ENTRY = "AI judge fan club (2 members, 1 is the AI)";

if (ENTRY.length < 1 || ENTRY.length > 140 || /[\r\n]/.test(ENTRY)) {
  throw new Error(`Invalid entry length or format: ${ENTRY.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
