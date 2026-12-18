import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: the out-of-office auto-reply a cat leaves while its
// owner is on vacation. One short line, cap 200 characters. The
// joke is built from three cat priorities in order: the nap is
// non-negotiable, the treat jar is the only escalation path, and
// the closing grievance about yesterday's late dinner reminds
// everyone who actually runs the house.
const LINE =
  "I'm out of office until Monday, asleep in the sun patch. Urgent? Shake the treat jar. Everything else can wait — like my dinner, which was late yesterday. — The Cat";

const CAP = 200;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line.length > CAP) {
    throw new Error(
      `Line is ${line.length} characters, over the ${CAP}-character cap.`
    );
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outPath =
    process.env.MAKEFUN_OUTPUT ??
    (outDir ? `${outDir}/entry.txt` : "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
}

main();
