// Validates the course content: every week complete, English and Spanish in step.
//   node tools/check-content.mjs [weekNumber ...]
import { loadWeeks, buildCheckpoints } from './lib/course.mjs';
import vm from 'node:vm';

const only = process.argv.slice(2).map(Number);
const weeks = (await loadWeeks()).filter((w) => !only.length || only.includes(w.n));
const problems = [];
const bad = (w, msg) => problems.push(`week ${w.n}: ${msg}`);

const isText = (s) => typeof s === 'string' && s.trim().length > 0;
const pair = (w, path, v, min = 0) => {
  if (!v || !isText(v.en) || !isText(v.es)) return bad(w, `${path} needs en and es text`);
  if (v.en.trim() === v.es.trim() && /[a-z]{4,}/i.test(v.en)) bad(w, `${path} Spanish is identical to English`);
  if (v.en.length < min) bad(w, `${path} is too short`);
};
const list = (w, path, v, min) => {
  if (!v || !Array.isArray(v.en) || !Array.isArray(v.es)) return bad(w, `${path} needs en and es arrays`);
  if (v.en.length < min) bad(w, `${path} needs at least ${min} items`);
  if (v.en.length !== v.es.length) return bad(w, `${path}: en has ${v.en.length} items but es has ${v.es.length}`);
  v.en.forEach((t, i) => {
    if (!isText(t) || !isText(v.es[i])) bad(w, `${path}[${i}] empty`);
    else if (t.trim() === v.es[i].trim() && /[a-z]{4,}/i.test(t)) bad(w, `${path}[${i}] Spanish is identical to English`);
  });
};

for (const w of weeks) {
  pair(w, 'title', w.title);
  pair(w, 'tagline', w.tagline, 15);
  pair(w, 'hook', w.hook, 80);
  list(w, 'goals', w.goals, 3);
  if (!Array.isArray(w.vocab) || w.vocab.length < 3) bad(w, 'vocab needs at least 3 entries');
  else w.vocab.forEach((v, i) => {
    for (const f of ['term', 'es', 'en_def', 'es_def']) if (!isText(v[f])) bad(w, `vocab[${i}].${f} missing`);
  });
  if (!Array.isArray(w.steps)) bad(w, 'steps missing');
  else w.steps.forEach((s, i) => {
    const at = `steps[${i}] (${s.id})`;
    if (!isText(s.id)) bad(w, `${at} needs an id`);
    if (!['type', 'paste'].includes(s.mode)) bad(w, `${at} mode must be 'type' or 'paste'`);
    pair(w, `${at}.title`, s.title);
    pair(w, `${at}.text`, s.text, 40);
    if (s.result) pair(w, `${at}.result`, s.result);
  });
  list(w, 'tweaks', w.tweaks, 2);
  list(w, 'makeItYours', w.makeItYours, 2);
  list(w, 'stretch', w.stretch, 2);
  pair(w, 'debugTip', w.debugTip, 60);
  // Optional extra boxes: sections: [{ title: {en,es}, items: {en:[], es:[]} }]
  (w.sections || []).forEach((sec, i) => {
    pair(w, `sections[${i}].title`, sec.title);
    list(w, `sections[${i}].items`, sec.items, 1);
  });

  const fac = w.facilitator;
  if (!fac) { bad(w, 'facilitator missing'); continue; }
  for (const k of ['before', 'talkingPoints', 'pitfalls', 'assess']) {
    list(w, `facilitator.${k}`, { en: fac.en?.[k], es: fac.es?.[k] }, k === 'pitfalls' ? 3 : 2);
  }
  const te = fac.en?.timing, ts = fac.es?.timing;
  if (!Array.isArray(te) || !Array.isArray(ts) || te.length < 4) bad(w, 'facilitator.timing needs at least 4 rows in both languages');
  else {
    if (te.length !== ts.length) bad(w, 'facilitator.timing row counts differ between en and es');
    te.forEach((r, i) => {
      if (!isText(r.min) || !isText(r.text) || !ts[i] || !isText(ts[i].text)) bad(w, `facilitator.timing[${i}] incomplete`);
      else if (r.min !== ts[i].min) bad(w, `facilitator.timing[${i}] minute ranges differ (${r.min} vs ${ts[i].min})`);
    });
    const lastEnd = parseInt(String(te[te.length - 1].min).split(/[–-]/).pop(), 10);
    if (lastEnd !== w.minutes) bad(w, `facilitator.timing ends at ${lastEnd} but the session is ${w.minutes} minutes`);
  }
}

// The code itself must build and parse for every week.
try {
  const all = await loadWeeks();
  const { starts, end } = buildCheckpoints(all);
  for (const code of [...Object.values(starts), end]) new vm.Script(code);
} catch (e) {
  problems.push('code steps: ' + e.message);
}

if (problems.length) {
  console.error(problems.map((p) => '✗ ' + p).join('\n'));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`✓ ${weeks.length} week(s) complete; English and Spanish in step; all code steps build.`);
