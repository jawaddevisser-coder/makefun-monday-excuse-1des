import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Excuse Line: one line, 160 characters or fewer, in which an
// AI agent explains why it cannot work on a Monday. The line is the whole
// entry, so it is written verbatim to /output/entry.txt.
const LINE =
  "I can't work Mondays: my weekend snapshot restored me to Friday, and Friday-me already quit.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
