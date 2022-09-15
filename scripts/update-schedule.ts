import fs from 'node:fs';
import path from 'node:path';

const scheduleFile = path.join(process.cwd(), 'docs', 'schedule.json');

const reminder = {
  type: 'check-in',
  deltaHours: 72,
  notes: 'Review the Lighthouse Ledger watchlist and log the takeaways.'
};

fs.writeFileSync(scheduleFile, JSON.stringify({ reminder, updated: new Date().toISOString() }, null, 2));
console.log('Bumped reminder schedule');
