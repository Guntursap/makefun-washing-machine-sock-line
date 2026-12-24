import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I kept your duck sock in my rubber seal as rent: three pairs of jeans plus a bath mat isn't 'delicate' — the duck was the only delicate thing in there.";

const wrappedInQuotes =
  (line.startsWith('"') && line.endsWith('"')) || (line.startsWith("'") && line.endsWith("'"));
if (
  !line.trim() ||
  line !== line.trim() ||
  wrappedInQuotes ||
  line.includes("\n") ||
  line.includes("\r") ||
  line.length > 160
) {
  console.error(
    `Invalid entry: must be one unwrapped line of at most 160 characters (got ${line.length}).`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
