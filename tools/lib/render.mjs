// Renders course content (course/content/*.mjs) into HTML:
//   student handouts, slide decks, the facilitator guide and the course hub.
// One source of truth, two languages: every page exists in English and Spanish.

import { applyStep } from './steps.mjs';

export const LANGS = ['en', 'es'];

// ---- naming ---------------------------------------------------------------
export const names = {
  en: { dir: 'en', week: (n) => `week-${n}.html`, facilitator: 'facilitator.html' },
  es: { dir: 'es', week: (n) => `semana-${n}.html`, facilitator: 'guia-facilitador.html' },
};

// ---- ui strings -----------------------------------------------------------
export const UI = {
  en: {
    course: 'Glitch Defenders',
    week: 'Week', bonus: 'Bonus', minutes: 'min',
    openPlayground: 'Open the playground at the start of this week',
    openFinished: "See this week's finished code",
    handout: 'Student handout', slides: 'Slides', facilitator: 'Facilitator guide',
    hub: 'All weeks', otherLang: 'Español', print: 'Print',
    story: 'The mission', goals: 'By the end of today you can…', words: 'Words to know',
    build: 'Build it', typeIt: 'Type it', pasteIt: 'Paste it, then read it',
    typeHint: 'Type this one yourself. Typing teaches your fingers and your brain.',
    pasteHint: 'This one is long. Paste it, then read it slowly and find the parts you already know.',
    insertAfter: 'Add this on the lines under:', insertBefore: 'Add this on the lines above:',
    replaceFind: 'Find this:', replaceWith: 'Replace it with:',
    pressRun: 'Press Run', checkpoint: 'Stuck, or missed a week?',
    tweaks: 'Try it', makeItYours: 'Make it yours', stretch: 'Stretch challenge',
    debug: 'Debugging tip', reflect: 'Before you go',
    reflectItems: ['One thing I learned today:', 'One thing I am proud of:', 'One thing I want to change next time:'],
    noSteps: 'No new code this week. You will use everything you have built.',
    copy: 'Copy', copied: 'Copied!',
    dlcNote: 'Optional bonus week',
    prev: 'Previous', next: 'Next', fullscreen: 'Full screen',
    slideStory: 'The mission', slidePlan: "Today's build", slideShare: 'Share and reflect',
    slideCode: 'Code', slideMore: '…more in the handout',
    teacher: 'For the teacher', before: 'Before class', timing: 'Plan (minutes)', talking: 'Say it like this',
    pitfalls: 'Where students get stuck', assess: 'Look for', steps: 'Steps this week',
    finishedCode: 'Finished code for this week (the "Catch up" button loads it)',
  },
  es: {
    course: 'Glitch Defenders',
    week: 'Semana', bonus: 'Extra', minutes: 'min',
    openPlayground: 'Abrir el taller al comienzo de esta semana',
    openFinished: 'Ver el código terminado de esta semana',
    handout: 'Guía del estudiante', slides: 'Diapositivas', facilitator: 'Guía del docente',
    hub: 'Todas las semanas', otherLang: 'English', print: 'Imprimir',
    story: 'La misión', goals: 'Al terminar hoy puedes…', words: 'Palabras para conocer',
    build: 'Constrúyelo', typeIt: 'Escríbelo', pasteIt: 'Pégalo y luego léelo',
    typeHint: 'Escribe este tú mismo. Escribir enseña a tus dedos y a tu cerebro.',
    pasteHint: 'Este es largo. Pégalo y luego léelo despacio para encontrar las partes que ya conoces.',
    insertAfter: 'Agrega esto en las líneas debajo de:', insertBefore: 'Agrega esto en las líneas encima de:',
    replaceFind: 'Busca esto:', replaceWith: 'Reemplázalo con:',
    pressRun: 'Presiona Ejecutar', checkpoint: '¿Atascado o faltaste una semana?',
    tweaks: 'Pruébalo', makeItYours: 'Hazlo tuyo', stretch: 'Reto extra',
    debug: 'Consejo para depurar', reflect: 'Antes de irte',
    reflectItems: ['Una cosa que aprendí hoy:', 'Una cosa de la que estoy orgulloso/a:', 'Una cosa que quiero cambiar la próxima vez:'],
    noSteps: 'Esta semana no hay código nuevo. Usarás todo lo que has construido.',
    copy: 'Copiar', copied: '¡Copiado!',
    dlcNote: 'Semana extra opcional',
    prev: 'Anterior', next: 'Siguiente', fullscreen: 'Pantalla completa',
    slideStory: 'La misión', slidePlan: 'Lo que construimos hoy', slideShare: 'Comparte y reflexiona',
    slideCode: 'Código', slideMore: '…más en la guía',
    teacher: 'Para el docente', before: 'Antes de la clase', timing: 'Plan (minutos)', talking: 'Cómo decirlo',
    pitfalls: 'Dónde se atascan los estudiantes', assess: 'Qué observar', steps: 'Pasos de esta semana',
    finishedCode: 'Código terminado de esta semana (el botón "Ponerme al día" lo carga)',
  },
};

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Minimal inline formatting for prose: `code` and **bold**.
export function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

const trimBlank = (s) => s.replace(/^\n+/, '').replace(/\n+$/, '');

// ---- what each step asks the student to do -----------------------------------
// We walk the code forward so a "replace" can show the right indentation.
export function describeSteps(week, startCode) {
  let code = startCode;
  return week.steps.map((step) => {
    const edits = (step.edits || []).map((e) => {
      if (e.insertAfter !== undefined) return { kind: 'after', anchor: e.insertAfter, code: trimBlank(e.code) };
      if (e.insertBefore !== undefined) return { kind: 'before', anchor: e.insertBefore, code: trimBlank(e.code) };
      const at = code.indexOf(e.replace.from);
      const lineStart = code.lastIndexOf('\n', at - 1) + 1;
      const indent = /^[ ]*/.exec(code.slice(lineStart))[0];
      return { kind: 'replace', from: indent + e.replace.from, to: indent + e.replace.to };
    });
    code = applyStep(code, step, step.id);
    return { step, edits };
  });
}

function codeBlock(text, lang) {
  return `<pre class="code" data-lang="${lang}"><code>${esc(text)}</code></pre>`;
}

function anchorBlock(text) {
  return `<pre class="anchor"><code>${esc(text.replace(/^\n+/, ''))}</code></pre>`;
}

const list = (items) => `<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`;

function pageHead(title, lang, css, extra = '') {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${css}">${extra}
</head>`;
}

const copyScript = (ui) => `<script>
document.querySelectorAll('.code-wrap button').forEach(function (b) {
  b.addEventListener('click', function () {
    var t = b.parentNode.querySelector('code').textContent;
    var done = function () { var o = b.textContent; b.textContent = ${JSON.stringify(ui.copied)}; setTimeout(function () { b.textContent = o; }, 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done); else done();
  });
});
</script>`;

// ---- student handout ---------------------------------------------------------
export function renderHandout(week, lang, ctx) {
  const ui = UI[lang];
  const other = lang === 'en' ? 'es' : 'en';
  const described = describeSteps(week, ctx.starts[week.n]);
  const playRel = `../../play/index.html?week=${week.n}&lang=${lang}`;
  const finishedRel = `../../play/index.html?week=${week.n < 8 ? week.n + 1 : 'free'}&lang=${lang}`;
  const title = `${ui.week} ${week.n}: ${week.title[lang]}`;

  const steps = described.map(({ step, edits }, i) => {
    const blocks = edits.map((e) => {
      if (e.kind === 'after') return `<p class="where">${esc(ui.insertAfter)}</p>${anchorBlock(e.anchor)}${wrapCode(e.code, ui)}`;
      if (e.kind === 'before') return `<p class="where">${esc(ui.insertBefore)}</p>${anchorBlock(e.anchor)}${wrapCode(e.code, ui)}`;
      return `<p class="where">${esc(ui.replaceFind)}</p>${anchorBlock(e.from)}<p class="where">${esc(ui.replaceWith)}</p>${wrapCode(e.to, ui)}`;
    }).join('');
    const mode = step.mode === 'paste' ? ui.pasteIt : ui.typeIt;
    return `<li class="step ${step.mode}">
  <div class="step-head"><span class="badge ${step.mode}">${esc(mode)}</span><h3>${esc(step.title[lang])}</h3></div>
  <p>${inline(step.text[lang])}</p>
  ${blocks || ''}
  ${step.result ? `<div class="result"><strong>${esc(ui.pressRun)}.</strong> ${inline(step.result[lang])}</div>` : ''}
</li>`;
  }).join('\n');

  const vocab = week.vocab.map((v) => {
    const term = lang === 'es' && v.es && v.es !== v.term ? `${esc(v.es)} <span class="en">(${esc(v.term)})</span>` : esc(v.term);
    return `<div class="word"><dt>${term}</dt><dd>${inline(lang === 'es' ? v.es_def : v.en_def)}</dd></div>`;
  }).join('');

  const sections = (week.sections || []).map((s) =>
    `<section class="box extra"><h2>${esc(s.title[lang])}</h2>${list(s.items[lang])}</section>`).join('\n');

  return `${pageHead(`${title} · ${ui.course}`, lang, '../course.css')}
<body class="handout">
<header class="top">
  <a class="brand" href="../index.html?lang=${lang}">${esc(ui.course)}</a>
  <nav>
    <a href="../index.html?lang=${lang}">${esc(ui.hub)}</a>
    <a href="../slides/${names[lang].dir}/${names[lang].week(week.n)}">${esc(ui.slides)}</a>
    <a href="../${names[other].dir}/${names[other].week(week.n)}" hreflang="${other}">${esc(UI[lang].otherLang)}</a>
    <button type="button" onclick="window.print()">${esc(ui.print)}</button>
  </nav>
</header>
<main>
  <p class="kicker">${week.dlc ? esc(ui.bonus) + ' · ' : ''}${esc(ui.week)} ${week.n} · ${week.minutes} ${esc(ui.minutes)}${week.dlc ? ' · ' + esc(ui.dlcNote) : ''}</p>
  <h1>${esc(week.title[lang])}</h1>
  <p class="tagline">${esc(week.tagline[lang])}</p>
  <p class="actions"><a class="btn" href="${playRel}">▶ ${esc(ui.openPlayground)}</a></p>

  <section class="box story"><h2>${esc(ui.story)}</h2><p>${inline(week.hook[lang])}</p></section>
  <section class="box"><h2>${esc(ui.goals)}</h2>${list(week.goals[lang])}</section>
  <section class="box"><h2>${esc(ui.words)}</h2><dl class="words">${vocab}</dl></section>

  <section class="build"><h2>${esc(ui.build)}</h2>
  ${week.steps.length ? `<p class="hint"><span class="badge type">${esc(ui.typeIt)}</span> ${esc(ui.typeHint)}<br><span class="badge paste">${esc(ui.pasteIt)}</span> ${esc(ui.pasteHint)}</p><ol class="steps">${steps}</ol>` : `<p>${esc(ui.noSteps)}</p>`}
  </section>

  <section class="box"><h2>${esc(ui.tweaks)}</h2>${list(week.tweaks[lang])}</section>
  <section class="box"><h2>${esc(ui.makeItYours)}</h2>${list(week.makeItYours[lang])}</section>
  <section class="box"><h2>${esc(ui.stretch)}</h2>${list(week.stretch[lang])}</section>
  ${sections}
  <section class="box tip"><h2>${esc(ui.debug)}</h2><p>${inline(week.debugTip[lang])}</p></section>
  <section class="box catchup"><h2>${esc(ui.checkpoint)}</h2>
    <p>${lang === 'en'
      ? `In the playground, the week picker at the top switches to any week's starting code, and <strong>Catch up</strong> loads the finished code for this week. Your own code is always kept safe, and you can get it back.`
      : `En el taller, el selector de semana de arriba cambia al código inicial de cualquier semana, y <strong>Ponerme al día</strong> carga el código terminado de esta semana. Tu propio código siempre se guarda y puedes recuperarlo.`}</p>
    <p><a class="btn alt" href="${finishedRel}">${esc(ui.openFinished)}</a></p></section>
  <section class="box reflect"><h2>${esc(ui.reflect)}</h2><ul class="lines">${ui.reflectItems.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>
</main>
${copyScript(ui)}
</body></html>
`;
}

function wrapCode(text, ui) {
  return `<div class="code-wrap"><button type="button">${esc(ui.copy)}</button>${codeBlock(text, 'js')}</div>`;
}

// ---- slides --------------------------------------------------------------------
export function renderSlides(week, lang, ctx) {
  const ui = UI[lang];
  const other = lang === 'en' ? 'es' : 'en';
  const described = describeSteps(week, ctx.starts[week.n]);
  const slide = (cls, body) => `<section class="slide ${cls}">${body}</section>`;
  const slides = [];

  slides.push(slide('title', `<p class="kicker">${week.dlc ? esc(ui.bonus) + ' · ' : ''}${esc(ui.week)} ${week.n}</p><h1>${esc(week.title[lang])}</h1><p class="tagline">${esc(week.tagline[lang])}</p>`));
  slides.push(slide('story', `<h2>${esc(ui.slideStory)}</h2><p class="big">${inline(week.hook[lang])}</p>`));
  slides.push(slide('list', `<h2>${esc(ui.goals)}</h2>${list(week.goals[lang])}`));
  slides.push(slide('words', `<h2>${esc(ui.words)}</h2><dl>${week.vocab.map((v) => {
    const term = lang === 'es' && v.es && v.es !== v.term ? `${esc(v.es)} <span class="en">(${esc(v.term)})</span>` : esc(v.term);
    return `<div><dt>${term}</dt><dd>${inline(lang === 'es' ? v.es_def : v.en_def)}</dd></div>`;
  }).join('')}</dl>`));
  if (week.steps.length) {
    slides.push(slide('list', `<h2>${esc(ui.slidePlan)}</h2><ol>${week.steps.map((s) => `<li>${esc(s.title[lang])}</li>`).join('')}</ol>`));
  }
  described.forEach(({ step, edits }, i) => {
    const first = edits[0];
    let code = '';
    if (first) {
      const text = first.kind === 'replace' ? first.to : first.code;
      const lines = text.split('\n');
      const shown = lines.slice(0, 14).join('\n') + (lines.length > 14 ? '\n…' : '');
      code = codeBlock(shown, 'js') + (edits.length > 1 || lines.length > 14 ? `<p class="more">${esc(ui.slideMore)}</p>` : '');
    }
    slides.push(slide('step', `<p class="kicker">${esc(ui.build)} ${i + 1}/${described.length} · <span class="badge ${step.mode}">${esc(step.mode === 'paste' ? ui.pasteIt : ui.typeIt)}</span></p><h2>${esc(step.title[lang])}</h2><p>${inline(step.text[lang])}</p>${code}`));
    if (step.result) slides.push(slide('result', `<h2>▶ ${esc(ui.pressRun)}</h2><p class="big">${inline(step.result[lang])}</p>`));
  });
  slides.push(slide('list', `<h2>${esc(ui.tweaks)}</h2>${list(week.tweaks[lang])}`));
  slides.push(slide('list', `<h2>${esc(ui.makeItYours)}</h2>${list(week.makeItYours[lang])}`));
  slides.push(slide('list', `<h2>${esc(ui.stretch)}</h2>${list(week.stretch[lang])}`));
  for (const s of week.sections || []) slides.push(slide('list', `<h2>${esc(s.title[lang])}</h2>${list(s.items[lang])}`));
  slides.push(slide('tip', `<h2>${esc(ui.debug)}</h2><p class="big">${inline(week.debugTip[lang])}</p>`));
  slides.push(slide('list', `<h2>${esc(ui.slideShare)}</h2><ul>${ui.reflectItems.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`));

  return `${pageHead(`${ui.week} ${week.n}: ${week.title[lang]} · ${ui.slides}`, lang, '../../slides.css')}
<body class="deck">
<div id="stage">${slides.join('\n')}</div>
<div class="bar">
  <a href="../../${names[lang].dir}/${names[lang].week(week.n)}">${esc(ui.handout)}</a>
  <a href="../${names[other].dir}/${names[other].week(week.n)}" hreflang="${other}">${esc(UI[lang].otherLang)}</a>
  <span class="spacer"></span>
  <button type="button" id="prev" aria-label="${esc(ui.prev)}">◀</button>
  <span id="count"></span>
  <button type="button" id="next" aria-label="${esc(ui.next)}">▶</button>
  <button type="button" id="full">${esc(ui.fullscreen)}</button>
</div>
<script>
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var i = 0;
  var m = /#(\\d+)/.exec(location.hash); if (m) i = Math.min(slides.length - 1, Math.max(0, parseInt(m[1], 10) - 1));
  function show(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach(function (s, k) { s.hidden = k !== i; });
    document.getElementById('count').textContent = (i + 1) + ' / ' + slides.length;
    history.replaceState(null, '', '#' + (i + 1));
  }
  document.getElementById('prev').onclick = function () { show(i - 1); };
  document.getElementById('next').onclick = function () { show(i + 1); };
  document.getElementById('full').onclick = function () {
    var d = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen();
  };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(i + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(i - 1); }
    else if (e.key === 'Home') show(0); else if (e.key === 'End') show(slides.length - 1);
    else if (e.key === 'f' || e.key === 'F') document.getElementById('full').click();
  });
  var x0 = null;
  document.getElementById('stage').addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; });
  document.getElementById('stage').addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
  });
  show(i);
})();
</script>
</body></html>
`;
}

// ---- facilitator guide -------------------------------------------------------
export function renderFacilitator(weeks, guide, lang, ctx) {
  const ui = UI[lang];
  const other = lang === 'en' ? 'es' : 'en';
  const general = guide.sections.map((s) => `<section class="box" id="${esc(s.id)}"><h2>${esc(s.title[lang])}</h2>${
    s.body[lang].map((p) => (p.startsWith('- ') ? '' : `<p>${inline(p)}</p>`)).join('')
  }${(() => { const b = s.body[lang].filter((p) => p.startsWith('- ')); return b.length ? list(b.map((p) => p.slice(2))) : ''; })()}</section>`).join('\n');

  const perWeek = weeks.map((w) => {
    const f = w.facilitator[lang];
    const finished = `../../play/index.html?week=${w.n < 8 ? w.n + 1 : 'free'}&lang=${lang}`;
    return `<section class="week" id="w${w.n}">
  <h2>${w.dlc ? esc(ui.bonus) + ' · ' : ''}${esc(ui.week)} ${w.n}: ${esc(w.title[lang])} <span class="mins">${w.minutes} ${esc(ui.minutes)}</span></h2>
  <p class="tagline">${esc(w.tagline[lang])}</p>
  <p class="links"><a href="${names[lang].week(w.n)}">${esc(ui.handout)}</a> · <a href="../slides/${names[lang].dir}/${names[lang].week(w.n)}">${esc(ui.slides)}</a> · <a href="../../play/index.html?week=${w.n}&lang=${lang}">▶ ${esc(ui.openPlayground)}</a> · <a href="${finished}">${esc(ui.openFinished)}</a></p>
  <div class="cols">
    <div class="box"><h3>${esc(ui.before)}</h3>${list(f.before)}</div>
    <div class="box"><h3>${esc(ui.timing)}</h3><table class="timing"><tbody>${f.timing.map((r) => `<tr><th>${esc(r.min)}</th><td>${inline(r.text)}</td></tr>`).join('')}</tbody></table></div>
  </div>
  <div class="cols">
    <div class="box"><h3>${esc(ui.talking)}</h3>${list(f.talkingPoints)}</div>
    <div class="box"><h3>${esc(ui.pitfalls)}</h3>${list(f.pitfalls)}</div>
  </div>
  <div class="box"><h3>${esc(ui.assess)}</h3>${list(f.assess)}</div>
  ${w.steps.length ? `<details><summary>${esc(ui.steps)} (${w.steps.length})</summary><ol>${w.steps.map((s) => `<li><strong>${esc(s.title[lang])}</strong> · ${esc(s.mode === 'paste' ? ui.pasteIt : ui.typeIt)}</li>`).join('')}</ol></details>` : ''}
</section>`;
  }).join('\n');

  const toc = `<nav class="toc">${weeks.map((w) => `<a href="#w${w.n}">${w.n}. ${esc(w.title[lang])}</a>`).join('')}</nav>`;

  return `${pageHead(`${ui.facilitator} · ${ui.course}`, lang, '../course.css')}
<body class="guide">
<header class="top">
  <a class="brand" href="../index.html?lang=${lang}">${esc(ui.course)}</a>
  <nav>
    <a href="../index.html?lang=${lang}">${esc(ui.hub)}</a>
    <a href="../${names[other].dir}/${names[other].facilitator}" hreflang="${other}">${esc(UI[lang].otherLang)}</a>
    <button type="button" onclick="window.print()">${esc(ui.print)}</button>
  </nav>
</header>
<main>
  <p class="kicker">${esc(ui.teacher)}</p>
  <h1>${esc(guide.title[lang])}</h1>
  <p class="tagline">${esc(guide.tagline[lang])}</p>
  ${general}
  <h2 class="part">${esc(guide.weeksTitle[lang])}</h2>
  ${toc}
  ${perWeek}
</main>
</body></html>
`;
}

// ---- course hub ------------------------------------------------------------------
export function renderHub(weeks, guide) {
  const cards = (lang) => {
    const ui = UI[lang];
    return weeks.map((w) => `<li class="card${w.dlc ? ' dlc' : ''}">
  <p class="kicker">${w.dlc ? esc(ui.bonus) + ' · ' : ''}${esc(ui.week)} ${w.n}</p>
  <h3>${esc(w.title[lang])}</h3>
  <p>${esc(w.tagline[lang])}</p>
  <p class="links"><a href="${names[lang].dir}/${names[lang].week(w.n)}">${esc(ui.handout)}</a> · <a href="slides/${names[lang].dir}/${names[lang].week(w.n)}">${esc(ui.slides)}</a> · <a href="../play/index.html?week=${w.n}&lang=${lang}">▶ Playground</a></p>
</li>`).join('\n');
  };
  const intro = {
    en: { h: 'The course', p: 'Six weeks to build a complete game, plus two optional bonus weeks. Everything runs in a web browser, with no accounts and no installs. Students write real JavaScript with a professional game engine.', t: 'Teachers: start with the facilitator guide.', fg: 'Facilitator guide' },
    es: { h: 'El curso', p: 'Seis semanas para construir un juego completo, más dos semanas extra opcionales. Todo funciona en un navegador web, sin cuentas y sin instalar nada. Los estudiantes escriben JavaScript real con un motor de juegos profesional.', t: 'Docentes: empiecen con la guía del docente.', fg: 'Guía del docente' },
  };
  const block = (lang) => `<div lang-block="${lang}">
  <h1>Glitch <span>Defenders</span></h1>
  <p class="tagline">${esc(intro[lang].p)}</p>
  <p class="actions"><a class="btn" href="${names[lang].dir}/${names[lang].facilitator}">${esc(intro[lang].fg)}</a> <a class="btn alt" href="../play/index.html?lang=${lang}">▶ ${lang === 'en' ? 'Free play' : 'Juego libre'}</a></p>
  <p class="hint">${esc(intro[lang].t)}</p>
  <ul class="cards">${cards(lang)}</ul>
</div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Glitch Defenders · Course</title>
<link rel="stylesheet" href="course.css">
</head>
<body class="hub">
<header class="top"><a class="brand" href="../index.html">Glitch Defenders</a>
<nav><select id="lang" aria-label="Language / Idioma"><option value="en">English</option><option value="es">Español</option></select></nav></header>
<main>
${block('en')}
${block('es')}
</main>
<script>
(function () {
  var key = 'gd-lang', lang, m = /[?&]lang=(en|es)/.exec(location.search);
  try { lang = m ? m[1] : localStorage.getItem(key); } catch (e) { lang = m && m[1]; }
  if (lang !== 'en' && lang !== 'es') lang = (navigator.language || 'en').slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en';
  var sel = document.getElementById('lang');
  function apply() { document.documentElement.lang = lang; sel.value = lang; }
  sel.addEventListener('change', function () { lang = sel.value; try { localStorage.setItem(key, lang); } catch (e) {} apply(); });
  apply();
})();
</script>
</body></html>
`;
}
