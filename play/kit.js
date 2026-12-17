/*
 * Glitch Defenders helper kit  |  Kit de ayuda de Glitch Defenders
 * ------------------------------------------------------------------
 * Students do not need to edit this file. It provides three helpers
 * so lessons can focus on game ideas instead of device details:
 *
 *   Kit.Controls.create(scene)  -> keyboard + touch/mouse joystick in one
 *   Kit.pixelTexture(...)       -> turn rows of text into pixel art
 *   Kit.Sfx.play(name)          -> tiny synthesized sound effects
 *   Kit.Storage.get/set(key)    -> remember values (like a high score)
 *
 * Los estudiantes no necesitan editar este archivo.
 *
 * Plain script (no modules, no network requests) so it also works when
 * the portable version is opened straight from a folder.
 */
(function () {
  'use strict';

  var Kit = {};

  /* ---------------------------------------------------------------
   * Pixel art: rows of characters + a palette -> a Phaser texture.
   * '.' is transparent. Every other character looks up a color.
   * Arte de pixeles: filas de letras + una paleta -> una textura.
   * ------------------------------------------------------------- */
  Kit.pixelTexture = function (scene, key, rows, palette, scale) {
    scale = scale || 4;
    if (scene.textures.exists(key)) scene.textures.remove(key);
    var h = rows.length;
    var w = rows[0].length;
    var g = scene.make.graphics({ x: 0, y: 0, add: false });
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var ch = rows[y].charAt(x);
        if (ch === '.' || ch === ' ') continue;
        var css = palette[ch];
        if (!css) continue;
        g.fillStyle(Phaser.Display.Color.HexStringToColor(css).color, 1);
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    g.generateTexture(key, w * scale, h * scale);
    g.destroy();
  };

  /* ---------------------------------------------------------------
   * Controls: arrow keys / WASD, or drag anywhere (finger or mouse)
   * to steer. Returns {x, y} each between -1 and 1.
   * Controles: flechas / WASD, o arrastrar en cualquier parte.
   * ------------------------------------------------------------- */
  Kit.Controls = {
    create: function (scene) {
      var kb = scene.input.keyboard;
      var cursors = kb.createCursorKeys();
      var keys = kb.addKeys('W,A,S,D');
      var RADIUS = 56;
      var joy = { pointer: null, ox: 0, oy: 0 };
      var gfx = scene.add.graphics().setDepth(1000).setScrollFactor(0);

      scene.input.on('pointerdown', function (pointer, over) {
        // Taps on buttons/cards should not start steering.
        if (over && over.length) return;
        if (joy.pointer) return;
        joy.pointer = pointer;
        joy.ox = pointer.x;
        joy.oy = pointer.y;
      });
      scene.input.on('pointerup', function (pointer) {
        if (joy.pointer && joy.pointer.id === pointer.id) joy.pointer = null;
      });

      return {
        move: function () {
          var x = 0;
          var y = 0;
          if (cursors.left.isDown || keys.A.isDown) x -= 1;
          if (cursors.right.isDown || keys.D.isDown) x += 1;
          if (cursors.up.isDown || keys.W.isDown) y -= 1;
          if (cursors.down.isDown || keys.S.isDown) y += 1;

          gfx.clear();
          var p = joy.pointer;
          if (p && p.isDown) {
            var dx = p.x - joy.ox;
            var dy = p.y - joy.oy;
            var len = Math.sqrt(dx * dx + dy * dy);
            var cx = len > RADIUS ? (dx / len) * RADIUS : dx;
            var cy = len > RADIUS ? (dy / len) * RADIUS : dy;
            // Draw the joystick under the thumb.
            gfx.lineStyle(3, 0xffffff, 0.35);
            gfx.strokeCircle(joy.ox, joy.oy, RADIUS);
            gfx.fillStyle(0xffffff, 0.35);
            gfx.fillCircle(joy.ox + cx, joy.oy + cy, 22);
            if (len > 10) {
              x += cx / RADIUS;
              y += cy / RADIUS;
            }
          } else {
            joy.pointer = null;
          }

          var mag = Math.sqrt(x * x + y * y);
          if (mag > 1) {
            x /= mag;
            y /= mag;
          }
          return { x: x, y: y };
        }
      };
    }
  };

  /* ---------------------------------------------------------------
   * Sound effects made from scratch with the browser's audio engine.
   * No sound files needed. Efectos de sonido sin archivos.
   * ------------------------------------------------------------- */
  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    var a = audio();
    if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var osc = a.createOscillator();
    var gain = a.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(vol || 0.1, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(a.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  Kit.Sfx = {
    play: function (name) {
      try {
        switch (name) {
          case 'shoot':   tone(880, 0.08, 'square', 0.04, 440); break;
          case 'pop':     tone(300, 0.14, 'sawtooth', 0.07, 60); break;
          case 'hurt':    tone(160, 0.25, 'sawtooth', 0.12, 50); break;
          case 'levelup':
            tone(523, 0.12, 'triangle', 0.1, null, 0);
            tone(659, 0.12, 'triangle', 0.1, null, 0.1);
            tone(784, 0.2, 'triangle', 0.1, null, 0.2);
            break;
          case 'wave':    tone(220, 0.35, 'triangle', 0.1, 440); break;
          case 'gameover':
            tone(392, 0.2, 'square', 0.08, null, 0);
            tone(294, 0.2, 'square', 0.08, null, 0.2);
            tone(196, 0.5, 'square', 0.08, 98, 0.4);
            break;
        }
      } catch (e) { /* sound is optional */ }
    }
  };

  /* ---------------------------------------------------------------
   * Storage: remember a value between plays (a high score, say).
   * Inside the playground the page keeps the values safe for the game;
   * a saved game file or a hosted copy uses the browser's own storage.
   * Almacenamiento: recuerda un valor entre partidas (como un récord).
   * ------------------------------------------------------------- */
  var memory = (window.__GD_STORE && typeof window.__GD_STORE === 'object') ? window.__GD_STORE : null;
  Kit.Storage = {
    get: function (key, fallback) {
      try {
        if (memory) return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback;
        var raw = window.localStorage.getItem('gd-game-' + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try {
        if (memory) {
          memory[key] = value;
          window.parent.postMessage({ type: 'gd-store', key: key, value: value }, '*');
        } else {
          window.localStorage.setItem('gd-game-' + key, JSON.stringify(value));
        }
      } catch (e) { /* saving is optional */ }
    }
  };

  window.Kit = Kit;
})();
