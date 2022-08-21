import { writeFileSync } from 'node:fs';
import path from 'node:path';

const notesPath = path.resolve(process.cwd(), 'docs', 'notes.md');
const timestamp = new Date().toISOString();
const snippet = `- ${timestamp} — Remind self to double-check instrumentation on ` +
  `the Eth main signal feed.`;

writeFileSync(notesPath, `${snippet}\n`, { flag: 'a' });
console.log('Appended note to', notesPath);
