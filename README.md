# Glitch Defenders

A free, bilingual (English / Español) game development course for grades 6–8.
Students write real JavaScript with [Phaser 4](https://phaser.io) to build an
arena-survival game, then make it their own.

> Glitches are swarming your base. Build the robot, the blaster and the bugs.

**Status:** early prototype. The playground and the starter game work. Course
materials (handouts, facilitator guide, slides, flyer) are not written yet.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Bilingual landing page |
| `play/` | The playground: code editor, live preview, tweak panel, share/save |
| `starter/game.js` | The finished starter game students edit (source of truth) |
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
npm run build      # regenerate play/*.generated.js after editing starter/game.js or play/kit.js
npm run serve      # http://localhost:8080
npm run portable   # dist/portable and dist/glitch-defenders-portable.zip
```

`play/*.generated.js` are committed on purpose so GitHub Pages can serve the repo
as-is. Run `npm run build` before committing changes to `starter/` or `play/kit.js`.

### Tweak panel format

The tweak panel reads the `SETTINGS` block at the top of the game code. Each line:

```js
  heroSpeed: 200,   // English label | Etiqueta en español [min-max]
  heroColor: '#4de3ff',   // English label | Etiqueta en español
```

Numbers become sliders (range from `[min-max]`), `'#rrggbb'` strings become color pickers.

## Licenses

- Code: MIT (see `LICENSE`).
- Course materials (when added): CC BY-SA 4.0.
- Phaser (MIT) and CodeMirror (MIT) are vendored with their licenses in `vendor/`.
