// Builds the printable STEAM-night kit into steam/:
//   steam/index.html                   hub
//   steam/en/station-guide.html        volunteer one-pager (English)
//   steam/es/guia-de-la-estacion.html  volunteer one-pager (Spanish)
//   steam/take-home-card.html          bilingual cards with a QR code (8 per page)
//   steam/flyer.html                   bilingual flyer (fill-in blanks you can type into)
//   steam/signup.html                  bilingual paper sign-up sheet
// QR codes are drawn at build time from SITE_URL (tools/lib/site.mjs), so the
// pages need no scripts and work offline.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import qrcode from '../vendor/qrcode-generator/qrcode.mjs';
import { SITE_URL } from './lib/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'steam');
mkdirSync(join(out, 'en'), { recursive: true });
mkdirSync(join(out, 'es'), { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function qrSvg(text, label) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const m = 2; // quiet zone, in modules
  let path = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) path += `M${c + m} ${r + m}h1v1h-1z`;
    }
  }
  const size = n + m * 2;
  return `<svg class="qr" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges">` +
    `<rect width="${size}" height="${size}" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
}

const HOME = SITE_URL;
const stationUrl = (lang) => `${SITE_URL}play/index.html?station=1&lang=${lang}`;
const shortUrl = SITE_URL.replace(/^https?:\/\//, '');

const css = `
:root { --ink:#1b1033; --accent:#0a7c97; --line:#c9c2e3; }
* { box-sizing:border-box; }
body { margin:0; font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; color:var(--ink); background:#efeaff; }
a { color:var(--accent); }
.toolbar { display:flex; gap:10px; align-items:center; padding:10px 16px; background:#1d1438; color:#f1edff; }
.toolbar a { color:#4de3ff; } .toolbar button { font:inherit; padding:6px 14px; border-radius:8px; border:0; background:#4de3ff; color:#06222a; font-weight:700; cursor:pointer; }
.toolbar .sp { flex:1; }
.sheet { width:8.5in; min-height:11in; margin:16px auto; padding:.6in; background:#fff; box-shadow:0 2px 12px rgba(0,0,0,.2); }
h1 { font-size:30px; margin:0 0 4px; line-height:1.1; } h2 { font-size:17px; margin:16px 0 4px; color:var(--accent); } h3 { margin:0 0 4px; font-size:15px; }
.sub { color:#4b4270; margin:0 0 10px; }
.brand { font-weight:900; letter-spacing:.03em; color:var(--accent); text-transform:uppercase; font-size:13px; }
.qr { width:1.5in; height:1.5in; display:block; }
table { border-collapse:collapse; width:100%; } td, th { border:1px solid var(--line); padding:6px 8px; vertical-align:top; text-align:left; }
th { background:#f3f0ff; font-size:13px; }
ul, ol { margin:4px 0 4px 20px; padding:0; } li { margin:2px 0; }
.box { border:2px solid var(--accent); border-radius:10px; padding:10px 14px; margin:10px 0; }
.fill { display:inline-block; min-width:2.6in; border-bottom:2px dashed #7a70a8; padding:0 4px; }
.fill:empty::before { content:attr(data-ph); color:#9a92c0; }
.two { display:grid; grid-template-columns:1fr 1fr; gap:.35in; }
.two > div + div { border-left:2px solid var(--line); padding-left:.35in; }
.tag { font-size:12px; font-weight:800; letter-spacing:.08em; color:#4b4270; text-transform:uppercase; }
.small { font-size:12px; color:#4b4270; }
/* take-home cards */
.cards { display:grid; grid-template-columns:1fr 1fr; grid-auto-rows:2.5in; gap:0; padding:0; }
.card { border:1px dashed #999; padding:.14in .18in; display:grid; grid-template-columns:1fr 1.15in; gap:.12in; align-items:center; overflow:hidden; }
.card .qr { width:1.15in; height:1.15in; }
.card h3 { font-size:16px; color:var(--accent); margin:0 0 2px; } .card p { margin:2px 0; font-size:11.5px; line-height:1.3; } .card .url { font:600 10.5px ui-monospace,Consolas,monospace; word-break:break-all; }
[contenteditable]:hover { background:#fffbd6; } [contenteditable]:focus { outline:2px solid var(--accent); }
.sign td { height:.38in; }
.hubgrid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; }
@media print {
  body { background:#fff; } .toolbar { display:none; }
  .sheet { margin:0; box-shadow:none; width:auto; min-height:0; padding:.3in; page-break-after:always; }
  .sheet:last-child { page-break-after:auto; }
  [contenteditable]:hover { background:none; } .fill { border-bottom-color:#000; } .fill:empty::before { color:transparent; }
  @page { size:letter; margin:.3in; }
}`;
writeFileSync(join(out, 'steam.css'), css.trim() + '\n');

function page({ title, lang = 'en', body, depth = 0, printable = true }) {
  const up = '../'.repeat(depth);
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Glitch Defenders</title><link rel="stylesheet" href="${up}steam.css"></head>
<body>
<div class="toolbar"><a href="${up}index.html">← STEAM night kit</a><span class="sp"></span>${printable ? '<button type="button" onclick="window.print()">Print / Imprimir</button>' : ''}</div>
${body}
</body></html>
`;
}

/* ------------------------------------------------------------------ */
/* Station guide (one page per language)                              */
/* ------------------------------------------------------------------ */
const GUIDE = {
  en: {
    file: 'en/station-guide.html', title: 'Station guide', brand: 'STEAM night station',
    h1: 'Make a game in 10 minutes',
    lead: 'Visitors change a real, working game: first with sliders, then by typing real code. Nothing is saved and nobody needs an account.',
    setup: 'Setup (5 minutes)',
    setupItems: [
      'Open the station link on each device (or scan the code on this page). Press <b>F11</b> for full screen. Bookmark it.',
      'Use a keyboard if you can: Quest 3 types a number. On a tablet the on-screen keyboard works too.',
      'Test one full run yourself. Sound starts after the first tap or key press, so tell visitors to click the game once.',
      'No Wi-Fi? Use the offline copy (the portable folder) and open <code>play/index.html?station=1</code>.',
    ],
    scriptH: 'The 10-minute visit',
    scriptRows: [
      ['0:00', 'Welcome', 'Ask: "Who has played a game like this?" Point at the hearts and the score at the top. Say: "Today you\'ll change a real game."'],
      ['0:30', 'Quest 1: Play', 'They play for about a minute. Move with arrows, WASD or a finger drag. The blaster aims itself.'],
      ['2:00', 'Quest 2: Tweak', 'Sliders and color pickers change the game. Prompt: "What if your hero was super fast? What if glitches were tiny?"'],
      ['4:30', 'Quest 3: Type code', 'The number on the yellow line is already selected. They type <b>100</b> (or their own number) and press Run. Say: "That\'s real code. Programmers do exactly this."'],
      ['8:00', 'Celebrate', 'Show the "You did it!" screen. Ask what they changed. Hand over a take-home card and point at the QR code.'],
      ['9:30', 'Next player', 'Press <b>Next player ↺</b>. It resets everything. Never ask for names.'],
    ],
    scriptCols: ['Time', 'Step', 'What to say and do'],
    stuckH: 'If someone is stuck',
    stuck: [
      '<b>Red error bar:</b> they typed a letter or removed a comma. Say "Computers are picky, let\'s find it together." Press Ctrl+Z, or press Next player.',
      '<b>Nothing happens on Run:</b> click the game once, then try the arrow keys.',
      '<b>Too hard or too easy:</b> in Quest 2, move "Hero health" up or "Glitch speed" down.',
      '<b>They want more:</b> hand them the card. At home, the course starts from scratch and takes about 6 weeks.',
    ],
    privH: 'Privacy',
    priv: 'This station stores nothing: no names, no accounts, no saved games. Press Next player between visitors.',
    scan: 'Scan to open the station',
    kit: 'Printable: take-home cards, flyer and sign-up sheet are in the same kit.',
  },
  es: {
    file: 'es/guia-de-la-estacion.html', title: 'Guía de la estación', brand: 'Estación de la noche STEAM',
    h1: 'Crea un juego en 10 minutos',
    lead: 'Los visitantes cambian un juego real que funciona: primero con controles deslizantes y luego escribiendo código de verdad. No se guarda nada y nadie necesita una cuenta.',
    setup: 'Preparación (5 minutos)',
    setupItems: [
      'Abre el enlace de la estación en cada dispositivo (o escanea el código de esta página). Presiona <b>F11</b> para pantalla completa. Guárdalo como marcador.',
      'Usa un teclado si puedes: la Misión 3 escribe un número. En una tableta también sirve el teclado en pantalla.',
      'Haz tú una prueba completa. El sonido empieza después del primer toque o tecla, así que pide a los visitantes que hagan clic en el juego una vez.',
      '¿Sin Wi-Fi? Usa la copia sin conexión (la carpeta portátil) y abre <code>play/index.html?station=1</code>.',
    ],
    scriptH: 'La visita de 10 minutos',
    scriptRows: [
      ['0:00', 'Bienvenida', 'Pregunta: "¿Quién ha jugado algo así?" Señala los corazones y el puntaje de arriba. Di: "Hoy vas a cambiar un juego de verdad."'],
      ['0:30', 'Misión 1: Juega', 'Juegan cerca de un minuto. Se mueven con flechas, WASD o arrastrando el dedo. El cañón apunta solo.'],
      ['2:00', 'Misión 2: Modifica', 'Los controles deslizantes y los selectores de color cambian el juego. Pregunta: "¿Y si tu héroe fuera superrápido? ¿Y si los glitches fueran diminutos?"'],
      ['4:30', 'Misión 3: Escribe código', 'El número de la línea amarilla ya está seleccionado. Escriben <b>100</b> (o su propio número) y presionan Ejecutar. Di: "Eso es código de verdad. Los programadores hacen exactamente esto."'],
      ['8:00', 'A celebrar', 'Muestra la pantalla "¡Lo lograste!". Pregunta qué cambiaron. Entrega una tarjeta para llevar y señala el código QR.'],
      ['9:30', 'Siguiente jugador', 'Presiona <b>Siguiente jugador ↺</b>. Todo vuelve al inicio. Nunca pidas nombres.'],
    ],
    scriptCols: ['Hora', 'Paso', 'Qué decir y hacer'],
    stuckH: 'Si alguien se atora',
    stuck: [
      '<b>Barra roja de error:</b> escribieron una letra o borraron una coma. Di: "Las computadoras son delicadas, busquémoslo juntos." Presiona Ctrl+Z o Siguiente jugador.',
      '<b>No pasa nada al Ejecutar:</b> haz clic una vez en el juego y prueba las flechas.',
      '<b>Muy difícil o muy fácil:</b> en la Misión 2, sube "Vida del héroe" o baja "Velocidad de los glitches".',
      '<b>Quieren más:</b> dales la tarjeta. En casa, el curso empieza desde cero y dura unas 6 semanas.',
    ],
    privH: 'Privacidad',
    priv: 'Esta estación no guarda nada: ni nombres, ni cuentas, ni juegos. Presiona Siguiente jugador entre visitantes.',
    scan: 'Escanea para abrir la estación',
    kit: 'Imprimible: las tarjetas para llevar, el volante y la hoja de inscripción están en el mismo paquete.',
  },
};

for (const lang of ['en', 'es']) {
  const g = GUIDE[lang];
  const rows = g.scriptRows.map((r) => `<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td><td>${r[2]}</td></tr>`).join('');
  const body = `<div class="sheet">
<div class="brand">Glitch Defenders · ${esc(g.brand)}</div>
<div style="display:flex;gap:.3in;align-items:flex-start;justify-content:space-between">
<div><h1>${esc(g.h1)}</h1><p class="sub">${esc(g.lead)}</p></div>
<div style="text-align:center">${qrSvg(stationUrl(lang), g.scan)}<div class="small">${esc(g.scan)}</div></div>
</div>
<h2>${esc(g.setup)}</h2><ul>${g.setupItems.map((i) => `<li>${i}</li>`).join('')}</ul>
<p class="small">${esc(stationUrl(lang))}</p>
<h2>${esc(g.scriptH)}</h2>
<table><tr>${g.scriptCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows}</table>
<h2>${esc(g.stuckH)}</h2><ul>${g.stuck.map((i) => `<li>${i}</li>`).join('')}</ul>
<div class="box"><b>${esc(g.privH)}:</b> ${esc(g.priv)}</div>
<p class="small">${esc(g.kit)}</p>
</div>`;
  writeFileSync(join(out, g.file), page({ title: g.title, lang, body, depth: 1 }));
}

/* ------------------------------------------------------------------ */
/* Take-home cards                                                    */
/* ------------------------------------------------------------------ */
const card = `<div class="card"><div>
<h3>Glitch Defenders</h3>
<p><b>You changed a real game today!</b> Keep going at home: free, no account, works in any browser.</p>
<p><b>¡Hoy cambiaste un juego de verdad!</b> Sigue en casa: gratis, sin cuenta, en cualquier navegador.</p>
<p class="url">${esc(shortUrl)}</p>
</div>${qrSvg(HOME, 'QR code: ' + shortUrl)}</div>`;
writeFileSync(join(out, 'take-home-card.html'), page({
  title: 'Take-home cards / Tarjetas para llevar', lang: 'en',
  body: `<div class="sheet cards">${card.repeat(8)}</div>`,
}));

/* ------------------------------------------------------------------ */
/* Flyer                                                              */
/* ------------------------------------------------------------------ */
const blank = (ph) => `<span class="fill" contenteditable="true" spellcheck="false" data-ph="${esc(ph)}"></span>`;
writeFileSync(join(out, 'flyer.html'), page({
  title: 'Flyer / Volante', lang: 'en',
  body: `<div class="sheet">
<div class="brand">Glitch Defenders</div>
<div class="two">
<div><h1>Build your own video game!</h1>
<p class="sub">A free after-school game-making course for grades 6 to 8.</p>
<ul>
<li>Write <b>real JavaScript</b> with a professional game engine. No blocks.</li>
<li>Build a complete game: a robot, a blaster and swarms of glitches.</li>
<li>6 weeks, plus 2 bonus weeks. About 1 hour a week.</li>
<li>Free. No accounts. Runs in a web browser on laptops, Chromebooks and tablets.</li>
<li>Materials in English and Spanish.</li>
</ul></div>
<div><h1>¡Crea tu propio videojuego!</h1>
<p class="sub">Un curso gratuito para hacer juegos después de clases, de 6.º a 8.º grado.</p>
<ul>
<li>Escribe <b>JavaScript de verdad</b> con un motor de juegos profesional. Sin bloques.</li>
<li>Crea un juego completo: un robot, un cañón y enjambres de glitches.</li>
<li>6 semanas, más 2 semanas extra. Cerca de 1 hora por semana.</li>
<li>Gratis. Sin cuentas. Funciona en el navegador de laptops, Chromebooks y tabletas.</li>
<li>Materiales en inglés y en español.</li>
</ul></div>
</div>
<div class="box" style="margin-top:.3in">
<table style="border:0"><tr><td style="border:0;width:60%">
<p><b>When / Cuándo:</b> ${blank('click to type the day and time')}</p>
<p><b>Where / Dónde:</b> ${blank('click to type the room')}</p>
<p><b>Starts / Empieza:</b> ${blank('click to type the date')}</p>
<p><b>Questions / Preguntas:</b> ${blank('click to type a contact')}</p>
</td><td style="border:0;text-align:center">${qrSvg(HOME, 'QR code: ' + shortUrl)}<div class="small">${esc(shortUrl)}</div></td></tr></table>
</div>
<p class="small">Scan the code to try the game now. / Escanea el código para probar el juego ahora.</p>
</div>`,
}));

/* ------------------------------------------------------------------ */
/* Sign-up sheet                                                      */
/* ------------------------------------------------------------------ */
const signRows = Array.from({ length: 18 }, (_, i) => `<tr><td style="width:.35in">${i + 1}</td><td></td><td style="width:.7in"></td><td></td><td style="width:1.4in"></td></tr>`).join('');
writeFileSync(join(out, 'signup.html'), page({
  title: 'Sign-up sheet / Hoja de inscripción', lang: 'en',
  body: `<div class="sheet">
<div class="brand">Glitch Defenders</div>
<h1>Sign-up sheet / Hoja de inscripción</h1>
<p class="sub">Game-making course, grades 6-8 / Curso de creación de juegos, 6.º a 8.º grado</p>
<p><b>Starts / Empieza:</b> ${blank('click to type the date')} &nbsp; <b>Where / Dónde:</b> ${blank('click to type the room')}</p>
<table class="sign"><tr><th>#</th><th>Student name / Nombre del estudiante</th><th>Grade / Grado</th><th>Parent or guardian contact / Contacto del padre o tutor</th><th>Device at home? / ¿Dispositivo en casa?</th></tr>${signRows}</table>
<p class="small" style="margin-top:10px">Device: computer, Chromebook, tablet or none (none is fine: all work happens in class). / Dispositivo: computadora, Chromebook, tableta o ninguno (está bien: todo el trabajo se hace en clase).</p>
<div class="box small"><b>Privacy / Privacidad:</b> This paper sheet is kept by the teacher or school. The Glitch Defenders website collects no names, accounts or student data. / Esta hoja de papel la guarda el docente o la escuela. El sitio de Glitch Defenders no recopila nombres, cuentas ni datos de estudiantes.</div>
</div>`,
}));

/* ------------------------------------------------------------------ */
/* Hub                                                                */
/* ------------------------------------------------------------------ */
writeFileSync(join(out, 'index.html'), page({
  title: 'STEAM night kit', lang: 'en', printable: false,
  body: `<div class="sheet" style="min-height:0">
<div class="brand">Glitch Defenders</div>
<h1>STEAM night kit / Paquete para la noche STEAM</h1>
<p class="sub">A 10-minute station where visitors change a real game, plus the printables. / Una estación de 10 minutos donde los visitantes cambian un juego real, más los imprimibles.</p>
<div class="hubgrid">
<div class="box"><h3>Station / Estación</h3>
<p><a href="${esc(stationUrl('en'))}">▶ Open station (English)</a><br><a href="${esc(stationUrl('es'))}">▶ Abrir estación (español)</a></p>
<p class="small">Local copy: <a href="../play/index.html?station=1&lang=en">English</a> · <a href="../play/index.html?station=1&lang=es">español</a></p></div>
<div class="box"><h3>Volunteer guide / Guía</h3><p><a href="en/station-guide.html">English</a><br><a href="es/guia-de-la-estacion.html">Español</a></p></div>
<div class="box"><h3>Printables / Imprimibles</h3><p><a href="take-home-card.html">Take-home cards / Tarjetas</a><br><a href="flyer.html">Flyer / Volante</a><br><a href="signup.html">Sign-up sheet / Hoja de inscripción</a></p></div>
</div>
<p class="small">QR codes point to ${esc(SITE_URL)} (change it in tools/lib/site.mjs). / Los códigos QR apuntan a ${esc(SITE_URL)}.</p>
</div>`,
}));

console.log('Wrote the STEAM-night kit to steam/ (QR target: ' + SITE_URL + ')');
