# Glitch Defenders

A free, bilingual (English / Español) game development course for grades 6–8.
Students write real JavaScript with [Phaser 4](https://phaser.io) to build an
arena-survival game, then make it their own.

> Glitches are swarming your base. Build the robot, the blaster and the bugs.

**Status:** the playground and the full 8-week course (6 weeks plus 2 optional
bonus weeks) are written in English and Spanish: student handouts, slides and a
facilitator guide. The Spanish still needs a native-speaker review. The STEAM
night workshop and flyer come next. The offline build has been tested over HTTP
but not yet opened straight from `file://` on a Chromebook.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Bilingual landing page |
| `play/` | The playground: code editor, live preview, tweak panel, week picker, share/save |
| `play/art.html` | Pixel Art Editor: draw sprites and copy the letter-grid code (works offline, no dependencies) |
| `course/content/` | **Source of truth for the course**: one bilingual file per week (`week-N.mjs`) plus `facilitator.mjs` |
| `course/scaffold/` | The week 1 starting code. Each week's later steps are applied on top of it |
| `course/{en,es,slides}/`, `course/index.html` | Generated handouts, slides and facilitator guide (committed so Pages can serve them) |
| `steam/` | **Generated** STEAM-night kit: station guide (EN/ES), take-home cards with QR, flyer, sign-up sheet. Source: `tools/build-steam.mjs` |
| `starter/game.js` | The finished game, **generated** from the course steps. Do not edit by hand |
| `vendor/` | Phaser 4.3.0 and CodeMirror 5, vendored so nothing loads from a CDN |
| `tools/` | Build, local server and portable-build scripts (Node 18+, no dependencies) |

## Design decisions

- **No accounts, no student data.** Code is autosaved in the student's own browser.
  Sharing puts the game inside the link itself, or saves a single `.html` file.
  Nothing is stored on a server, so there is nothing to moderate or protect.
- **Real code, no blocks.** JavaScript and Phaser. Later weeks move to VS Code for the Web.
- **Works on school Chromebooks and tablets.** Steering is keyboard, WASD or a drag-anywhere
  joystick (touch and mouse), and the weapon auto-aims, so one thumb is enough to play.
  Typing code on a tablet without a keyboard is still awkward; the Tweak tab covers that case.
- **Portable.** `npm run portable` builds an offline copy that runs from `index.html`
  with no server and no internet.
- **Bilingual.** Page UI, in-game text, comments in the starter and (later) all
  course materials in English and Spanish. Code keywords stay in English.

## Develop

```powershell
npm run build      # regenerate play/*.generated.js, starter/game.js and the course pages
npm run check      # validate the course: EN/ES parity, timings, every code step builds and parses
npm run serve      # http://localhost:8080
npm run portable   # dist/portable and dist/glitch-defenders-portable.zip
```

Generated files are committed on purpose so GitHub Pages can serve the repo
as-is. Edit `course/content/*.mjs` or `play/kit.js`, then run `npm run build` and
`npm run check` before committing. To see what a week's code looks like, run
`node tools/show-week.mjs N [start|end]`.

STEAM-night station: open `play/index.html?station=1` (add `&lang=es` for Spanish). It runs a guided
10-minute visit (play, tweak, type one number), saves nothing, and **Next player ↺** resets it. QR codes
point to `SITE_URL` in `tools/lib/site.mjs`: change it if the site moves, then `npm run build`.

The playground accepts `?week=N` (open at that week's starting code) and
`?lang=en|es`.

### Tweak panel format

The tweak panel reads the `SETTINGS` block at the top of the game code. Each line:

```js
  heroSpeed: 200,   // English label | Etiqueta en español [min-max]
  heroColor: '#4de3ff',   // English label | Etiqueta en español
```

Numbers become sliders (range from `[min-max]`), `'#rrggbb'` strings become color pickers.

## Licenses

- Code: MIT (see `LICENSE`).
- Course materials: CC BY-SA 4.0 (the repo `LICENSE` currently covers code only; add a course license file before wide release).
- Phaser (MIT) and CodeMirror (MIT) are vendored with their licenses in `vendor/`.
