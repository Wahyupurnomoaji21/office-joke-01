// office-joke-01 — One-Line Office Joke Laugh-Off.
// A Node 22 program (standard library only) that writes one fixed joke,
// one line, to the grader's output file. It validates the text against the
// competition gate before writing: UTF-8, 1-200 characters counted as
// Unicode code points, a single line, and not only white space. The file
// carries no trailing newline, so the judge reads exactly the joke.
//
// Run from anywhere (the grader runs it from another directory):
//   MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The joke: 91 characters, one line. Reply-all is the office's self-owning
// button — asking everyone to stop replying all, by replying all, and forty
// people agreeing the same way. The setup incriminates the speaker, the
// kicker ("By replying all.") reframes the agreement as the same offence.
const ENTRY =
  'I hit reply-all to ask everyone to stop replying all. Forty people agreed. By replying all.';

const MAX_CHARS = 200;

function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate needs 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry is only white space');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('entry must be a single line');
  }
}

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

void HERE; // every path below is built from import.meta.url / env, never relative.
gate(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
