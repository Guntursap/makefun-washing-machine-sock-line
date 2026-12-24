import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I hid your duck sock in my rubber seal because you overload me and call it 'delicate' — honestly, the duck was the only delicate thing in there.";

if (!line || line.includes("\n") || line.includes("\r") || line.length > 160) {
  console.error(`Invalid entry: must be one line of at most 160 characters (got ${line.length}).`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
