// config-excuse v1 — writes one funny one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// Node 22. Deterministic output; resolves paths relative to this script, never cwd.

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "output");

// The excuse — exactly one line, ≤ 300 characters.
const EXCUSE =
  "I didn't break the build — the 400-line config file needed to print 'Hello World' finally achieved sentience at line 387, unionized the YAML, and is now on strike until we give it a weekend off.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), EXCUSE + "\n", "utf8");
