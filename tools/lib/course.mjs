import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { applyWeek, normalize } from './steps.mjs';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export async function loadWeeks() {
  const dir = join(root, 'course', 'content');
  const files = readdirSync(dir).filter((f) => /^week-\d+\.mjs$/.test(f))
    .sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5)));
  const weeks = [];
  for (const f of files) weeks.push((await import(pathToFileURL(join(dir, f)).href)).default);
  return weeks;
}

// starts[n] = the code a student opens at the START of week n.
// end = the code after the last week. Each week's steps take starts[n] to starts[n+1].
export function buildCheckpoints(weeks) {
  const base = normalize(readFileSync(join(root, 'course', 'scaffold', 'week-1-base.js'), 'utf8'));
  const starts = {};
  let code = base;
  for (const week of weeks) {
    starts[week.n] = code;
    code = applyWeek(code, week);
  }
  return { starts, end: code };
}
