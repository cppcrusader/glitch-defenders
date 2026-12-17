// Prints what a student sees in a given week, to help write accurate lessons.
//   node tools/show-week.mjs 3            -> steps (with code) for week 3
//   node tools/show-week.mjs 3 start      -> the full code at the START of week 3
//   node tools/show-week.mjs 3 end        -> the full code at the END of week 3 (start of week 4)
import { loadWeeks, buildCheckpoints } from './lib/course.mjs';
const [n, what] = [Number(process.argv[2]), process.argv[3]];
const weeks = await loadWeeks();
const { starts, end } = buildCheckpoints(weeks);
if (what === 'start') console.log(starts[n]);
else if (what === 'end') console.log(starts[n + 1] ?? end);
else {
  const w = weeks.find((x) => x.n === n);
  console.log(`# Week ${n}: ${w.title.en}`);
  w.steps.forEach((s, i) => {
    console.log(`\n## Step ${i + 1} [${s.id}, ${s.mode}] ${s.title.en}\n${s.text.en}`);
    for (const e of s.edits || []) {
      if (e.insertAfter !== undefined) console.log(`-- insert after: ${e.insertAfter}\n${e.code}`);
      if (e.insertBefore !== undefined) console.log(`-- insert before: ${e.insertBefore}\n${e.code}`);
      if (e.replace) console.log(`-- replace:\n${e.replace.from}\n-- with:\n${e.replace.to}`);
    }
  });
}
