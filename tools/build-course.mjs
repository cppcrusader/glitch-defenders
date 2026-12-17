// Renders the course site from course/content:
//   course/index.html                       hub
//   course/{en,es}/week-N.html|semana-N     student handouts
//   course/{en,es}/facilitator|guia-...     facilitator guide
//   course/slides/{en,es}/...               slide decks
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadWeeks, buildCheckpoints, root } from './lib/course.mjs';
import { renderHandout, renderSlides, renderFacilitator, renderHub, names, LANGS } from './lib/render.mjs';
import guide from '../course/content/facilitator.mjs';

const weeks = await loadWeeks();
const ctx = buildCheckpoints(weeks);
const out = join(root, 'course');
for (const lang of LANGS) {
  mkdirSync(join(out, names[lang].dir), { recursive: true });
  mkdirSync(join(out, 'slides', names[lang].dir), { recursive: true });
}

let pages = 0;
const write = (rel, html) => { writeFileSync(join(out, rel), html); pages++; };
for (const lang of LANGS) {
  const d = names[lang].dir;
  for (const w of weeks) {
    write(`${d}/${names[lang].week(w.n)}`, renderHandout(w, lang, ctx));
    write(`slides/${d}/${names[lang].week(w.n)}`, renderSlides(w, lang, ctx));
  }
  write(`${d}/${names[lang].facilitator}`, renderFacilitator(weeks, guide, lang, ctx));
}
write('index.html', renderHub(weeks, guide));
console.log(`Rendered ${pages} course pages for ${weeks.length} weeks in ${LANGS.length} languages.`);
