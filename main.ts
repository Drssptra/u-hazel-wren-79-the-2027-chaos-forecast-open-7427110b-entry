import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2027: eggs need a payment plan, rent is due in rice, my salary arrives as grocery vouchers, and the ATM just prints IOUs that say 'good luck.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
