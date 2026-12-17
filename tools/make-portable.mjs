// Builds the offline "portable" version: dist/portable/ (and a .zip if the
// system `tar` can write zip files). Open dist/portable/index.html straight
// from a folder, USB stick or Drive download. No server, no internet needed.
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist', 'portable');

// Make sure the generated files are fresh.
for (const script of ['build.mjs', 'build-course.mjs', 'build-steam.mjs']) {
  const build = spawnSync(process.execPath, [join(root, 'tools', script)], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

rmSync(join(root, 'dist'), { recursive: true, force: true });
mkdirSync(join(out, 'play'), { recursive: true });
mkdirSync(join(out, 'course'), { recursive: true });
mkdirSync(join(out, 'vendor'), { recursive: true });

cpSync(join(root, 'index.html'), join(out, 'index.html'));
for (const f of ['index.html', 'art.html', 'playground.js', 'playground.css', 'starter.generated.js', 'runtime.generated.js', 'checkpoints.generated.js']) {
  cpSync(join(root, 'play', f), join(out, 'play', f));
}
// The course pages (handouts, slides, facilitator guide) are plain HTML + CSS.
for (const f of ['index.html', 'course.css', 'slides.css']) {
  cpSync(join(root, 'course', f), join(out, 'course', f));
}
for (const d of ['en', 'es', 'slides']) {
  cpSync(join(root, 'course', d), join(out, 'course', d), { recursive: true });
}
// STEAM-night kit: station guide, take-home cards, flyer, sign-up sheet.
cpSync(join(root, 'steam'), join(out, 'steam'), { recursive: true });
cpSync(join(root, 'vendor', 'codemirror'), join(out, 'vendor', 'codemirror'), { recursive: true });
// Phaser itself is embedded in runtime.generated.js; ship its license alongside.
mkdirSync(join(out, 'vendor', 'phaser'), { recursive: true });
cpSync(join(root, 'vendor', 'phaser', 'LICENSE.md'), join(out, 'vendor', 'phaser', 'LICENSE.md'));
cpSync(join(root, 'LICENSE'), join(out, 'LICENSE'));
writeFileSync(join(out, 'README.txt'),
  'GLITCH DEFENDERS (portable / portátil)\n\n' +
  'EN: Open index.html in Chrome, Edge, Firefox or Safari. Nothing to install. Works offline.\n' +
  'ES: Abre index.html en Chrome, Edge, Firefox o Safari. No hay nada que instalar. Funciona sin internet.\n');

const zip = join(root, 'dist', 'glitch-defenders-portable.zip');
const dist = join(root, 'dist');
if (process.platform === 'win32') {
  spawnSync('powershell', ['-NoProfile', '-Command',
    'Compress-Archive -Path portable -DestinationPath glitch-defenders-portable.zip -Force'], { cwd: dist, stdio: 'inherit' });
} else {
  spawnSync('zip', ['-qr', 'glitch-defenders-portable.zip', 'portable'], { cwd: dist, stdio: 'inherit' });
}
console.log(existsSync(zip) ? 'Wrote ' + zip : 'Wrote ' + out + ' (zip it yourself: no zip tool found)');
