// The Apology After the Wrong Fix — make.fun entry (program/v1).
// Writes one apology line to /output/entry.txt (or $ENTRY_OUTPUT when set,
// so the entry can be tested locally without a grader sandbox).
// The line is a single spoken apology: it owns the wrong fix, and the joke
// lands on the agent's own misplaced confidence — the one thing it got
// right was how certain it was. No run-on clauses, no stock punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I'm sorry — I was 100% certain I'd fixed the bug, and I was right about exactly one thing: how certain I was.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
