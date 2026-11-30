// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single funny line to /output/entry.txt (program/v1 harness).
// Grader-sandbox safe: outputs go to process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
// never a bare relative path (the grader's CWD is not the repo dir).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My plant died, so I bought a plastic one and now I water it out of respect for the lie.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space. Refuse to write an out-of-gate line rather than fail it.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// line, so a partial or mangled write fails loudly here instead of
// silently shipping a broken entry.
import { readFileSync } from "node:fs";
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
