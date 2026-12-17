/*
 * Glitch Defenders playground
 * Editor + live preview + tweak panel. No accounts, no server: the code
 * lives in this browser (localStorage) and in links/files students share.
 * Everything here is a plain script so the portable version works offline.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Text for the page itself (the game has its own words in game.js)    */
  /* ------------------------------------------------------------------ */
  var I18N = {
    en: {
      nextPlayer: 'Next player ↺', questNext: 'Next ▶', questDone: 'Great job!',
      q1t: 'Quest 1: Play!', q1x: 'Move with the arrow keys or WASD, or drag with your finger. Zap the glitches and do not let them catch you!',
      q2t: 'Quest 2: Tweak it!', q2x: 'Slide the sliders and pick colors to change the game. Try a super fast hero!',
      q3t: 'Quest 3: Type real code!', q3x: 'The number on the yellow line is selected. Type a new one, like 100, then press Run. A smaller fireDelay means a faster blaster!',
      q4t: 'You did it!', q4x: 'You just changed a real game with real code. Take a card to keep building at home!', q3ok: 'It worked! Look at that blaster!',
      run: '▶ Run', art: '🎨 Art', share: 'Share', export: 'Save file', reset: 'Reset', catchUp: 'Catch up', restore: 'Get my game back', restoredSwap: 'Swapped with your saved game. Press the button again to swap back.',
      downloadCode: 'Download code (.js)', openCode: 'Open a code file…', codeSaved: 'Code file saved!', codeOpened: 'Code file opened.', codeBad: 'That file could not be read as code.',
      weekFree: 'Free play: the finished game', week: 'Week', bonus: 'bonus',
      catchUpConfirm: 'Replace your code with the finished code for this week? Your own code is kept safe, and you can get it back.',
      caughtUp: 'Done! This is the finished code for this week.',
      tabCode: 'Code', tabTweak: 'Tweak', smaller: 'Smaller text', larger: 'Larger text',
      autosaved: 'Autosaved in this browser',
      shareTitle: 'Share your game',
      shareBody: 'Anyone with this link can play your game and open a copy to edit. Your own copy is not changed.',
      copy: 'Copy link', close: 'Close', copied: 'Link copied!',
      editThis: 'Edit this game',
      resetConfirm: 'Start this week over? Your changes will be replaced.',
      restoreBtn: 'Get my game back',
      loadedShared: 'You opened a shared game. Your own game was kept safe.',
      restored: 'Your game is back.',
      errLine: 'Oops! Line {n}: {m}',
      errNoLine: 'Oops! {m}',
      errHint: ' (click to jump to the line)',
      tweakHint: 'Move a slider and the game restarts with your change. Everything here is a line of code in the Code tab!',
      tweakEmpty: 'No settings found. Keep the SETTINGS block near the top of your code to use this panel.',
      exported: 'File saved!',
      linkTooLong: 'This link is a bit long. If it will not paste, use "Save file" instead.'
    },
    es: {
      nextPlayer: 'Siguiente jugador ↺', questNext: 'Siguiente ▶', questDone: '¡Buen trabajo!',
      q1t: 'Misión 1: ¡Juega!', q1x: 'Muévete con las flechas o WASD, o arrastra con el dedo. ¡Dispara a los glitches y no dejes que te atrapen!',
      q2t: 'Misión 2: ¡Modifícalo!', q2x: 'Mueve los controles y elige colores para cambiar el juego. ¡Prueba un héroe superrápido!',
      q3t: 'Misión 3: ¡Escribe código de verdad!', q3x: 'El número de la línea amarilla está seleccionado. Escribe uno nuevo, como 100, y presiona Ejecutar. ¡Un fireDelay más pequeño es un cañón más rápido!',
      q4t: '¡Lo lograste!', q4x: 'Acabas de cambiar un juego real con código real. ¡Toma una tarjeta para seguir creando en casa!', q3ok: '¡Funcionó! ¡Mira ese cañón!',
      run: '▶ Ejecutar', art: '🎨 Arte', share: 'Compartir', export: 'Guardar archivo', reset: 'Reiniciar', catchUp: 'Ponerme al día', restore: 'Recuperar mi juego', restoredSwap: 'Se cambió por tu juego guardado. Presiona el botón otra vez para volver.',
      downloadCode: 'Descargar código (.js)', openCode: 'Abrir un archivo de código…', codeSaved: '¡Archivo de código guardado!', codeOpened: 'Archivo de código abierto.', codeBad: 'No se pudo leer ese archivo como código.',
      weekFree: 'Juego libre: el juego terminado', week: 'Semana', bonus: 'extra',
      catchUpConfirm: '¿Reemplazar tu código con el código terminado de esta semana? Tu propio código se guarda y puedes recuperarlo.',
      caughtUp: '¡Listo! Este es el código terminado de esta semana.',
      tabCode: 'Código', tabTweak: 'Ajustes', smaller: 'Texto más pequeño', larger: 'Texto más grande',
      autosaved: 'Guardado automáticamente en este navegador',
      shareTitle: 'Comparte tu juego',
      shareBody: 'Cualquier persona con este enlace puede jugar tu juego y abrir una copia para editarla. Tu propia copia no cambia.',
      copy: 'Copiar enlace', close: 'Cerrar', copied: '¡Enlace copiado!',
      editThis: 'Editar este juego',
      resetConfirm: '¿Empezar esta semana de nuevo? Se reemplazarán tus cambios.',
      restoreBtn: 'Recuperar mi juego',
      loadedShared: 'Abriste un juego compartido. Tu propio juego está guardado.',
      restored: 'Tu juego ha vuelto.',
      errLine: '¡Ups! Línea {n}: {m}',
      errNoLine: '¡Ups! {m}',
      errHint: ' (haz clic para ir a la línea)',
      tweakHint: 'Mueve un control y el juego se reinicia con tu cambio. ¡Todo esto es una línea de código en la pestaña Código!',
      tweakEmpty: 'No se encontraron ajustes. Mantén el bloque SETTINGS cerca del inicio del código para usar este panel.',
      exported: '¡Archivo guardado!',
      linkTooLong: 'Este enlace es algo largo. Si no se puede pegar, usa "Guardar archivo".'
    }
  };

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  function $(id) { return document.getElementById(id); }

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* storage can be blocked; the playground still works */ }
    return null;
  }

  var CODE_KEY = 'gd-code-v1';
  // One backup per slot, so catching up or opening a friend's game in one week never erases another week's backup.
  function backupKey() { return 'gd-code-backup-v2-' + slot; }
  var SLOT_KEY = 'gd-slot';
  var STORE_KEY = 'gd-game-store';
  var CHECK = window.CHECKPOINTS || {};
  var COURSE = window.COURSE || [];

  // Each week has its own saved slot, so switching weeks never loses work.
  // "free" is the finished game (the STEAM-night game) and keeps the old key.
  function slotKey(id) { return id === 'free' ? CODE_KEY : 'gd-code-v2-w' + id; }
  function checkpointFor(id) { return id === 'free' ? CHECK.free : CHECK[id]; }
  function pickInitialSlot() {
    var m = /[?&]week=(\d+|free)/.exec(window.location.search);
    var id = m ? m[1] : (store(SLOT_KEY) || 'free');
    return (id === 'free' || CHECK[id]) ? id : 'free';
  }
  var slot = pickInitialSlot();
  function currentKey() { return slotKey(slot); }
  var LANG_KEY = 'gd-lang';
  var FONT_KEY = 'gd-font';

  var langParam = /[?&]lang=(en|es)/.exec(window.location.search);
  if (langParam) store(LANG_KEY, langParam[1]);
  var lang = store(LANG_KEY) ||
    ((navigator.language || 'en').slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en');
  if (!I18N[lang]) lang = 'en';

  function tr(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    $('lang').value = lang;
    $('btn-font-down').setAttribute('aria-label', tr('smaller'));
    $('btn-font-up').setAttribute('aria-label', tr('larger'));
    populateWeeks();
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = tr(el.getAttribute('data-i18n'));
    });
  }

  var toastTimer = null;
  function toast(message, actionLabel, action) {
    var el = $('toast');
    el.textContent = '';
    var span = document.createElement('span');
    span.textContent = message;
    el.appendChild(span);
    if (actionLabel) {
      var b = document.createElement('button');
      b.textContent = actionLabel;
      b.className = 'primary';
      b.addEventListener('click', function () { el.hidden = true; action(); });
      el.appendChild(b);
    }
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, actionLabel ? 12000 : 3500);
  }

  /* ------------------------------------------------------------------ */
  /* Share links: code -> compressed text in the URL hash                */
  /* ------------------------------------------------------------------ */
  function toB64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function fromB64(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function pipeBytes(bytes, transform) {
    return new Response(new Blob([bytes]).stream().pipeThrough(transform)).arrayBuffer()
      .then(function (buf) { return new Uint8Array(buf); });
  }
  function encodeCode(code) {
    var bytes = new TextEncoder().encode(code);
    if (window.CompressionStream) {
      return pipeBytes(bytes, new CompressionStream('deflate-raw')).then(function (out) {
        return 'z.' + toB64(out);
      });
    }
    return Promise.resolve('r.' + toB64(bytes));
  }
  function decodeCode(text) {
    var kind = text.slice(0, 2);
    var bytes = fromB64(text.slice(2));
    if (kind === 'z.') {
      return pipeBytes(bytes, new DecompressionStream('deflate-raw')).then(function (out) {
        return new TextDecoder().decode(out);
      });
    }
    return Promise.resolve(new TextDecoder().decode(bytes));
  }

  /* ------------------------------------------------------------------ */
  /* Editor                                                              */
  /* ------------------------------------------------------------------ */
  // In play-only view (someone else's game) we must never overwrite the viewer's own saved game.
  var station = /[?&]station=1/.test(window.location.search);
  var persist = !station;
  var startCode = station ? (CHECK.free || window.STARTER.game)
    : (store(currentKey()) || checkpointFor(slot) || window.STARTER.game);
  if (station) { slot = 'free'; document.body.classList.add('station'); }

  var cm = CodeMirror($('editor'), {
    value: startCode,
    mode: 'javascript',
    theme: 'material-darker',
    lineNumbers: true,
    indentUnit: 2,
    tabSize: 2,
    indentWithTabs: false,
    matchBrackets: true,
    autoCloseBrackets: true,
    extraKeys: {
      'Ctrl-Enter': function () { run(); },
      'Cmd-Enter': function () { run(); },
      Tab: function (c) {
        if (c.somethingSelected()) c.indentSelection('add');
        else c.replaceSelection('  ', 'end');
      }
    }
  });

  var fontSize = parseInt(store(FONT_KEY), 10) || 15;
  function applyFont() {
    cm.getWrapperElement().style.fontSize = fontSize + 'px';
    cm.refresh();
  }
  applyFont();

  var saveTimer = null;
  var errorLineHandle = null;
  cm.on('change', function () {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { if (persist) store(currentKey(), cm.getValue()); }, 400);
    clearErrorLine();
  });

  function clearErrorLine() {
    if (errorLineHandle !== null) {
      cm.removeLineClass(errorLineHandle, 'background', 'cm-error-line');
      errorLineHandle = null;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Running the game in a sandboxed frame                               */
  /* ------------------------------------------------------------------ */
  var preview = $('preview');
  var errorbar = $('errorbar');
  var lineOffset = 0;
  var lastErrorLine = null;

  function inline(s) { return s.replace(/<\/script/gi, '<\\/script'); }

  // Sandboxed games cannot touch localStorage, so the page keeps a small
  // key/value store for them (used by Kit.Storage for the high score).
  function gameStore() {
    var raw = store(STORE_KEY);
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? raw : '{}';
    } catch (e) { return '{}'; }
  }

  function previewHtml(code) {
    var head =
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden;' +
      'touch-action:none;user-select:none;-webkit-user-select:none}#game{width:100%;height:100%}</style>' +
      '</head><body><div id="game"></div>' +
      '<script>window.LANG=' + JSON.stringify(lang) + ';window.__GD_STORE=' + inline(gameStore()) + ';' +
      'window.addEventListener("error",function(e){parent.postMessage({type:"gd-error",message:e.message,line:e.lineno},"*")});' +
      'window.addEventListener("unhandledrejection",function(e){parent.postMessage({type:"gd-error",message:String(e.reason&&e.reason.message||e.reason),line:0},"*")});' +
      '<\/script>' +
      '<script>' + inline(window.RUNTIME.phaser) + '<\/script>' +
      '<script>' + inline(window.RUNTIME.kit) + '<\/script>' +
      '<script>\n';
    lineOffset = head.split('\n').length - 1;
    return head + inline(code) + '\n<\/script></body></html>';
  }

  function run() {
    clearErrorLine();
    errorbar.hidden = true;
    lastErrorLine = null;
    if (persist) store(currentKey(), cm.getValue());
    preview.srcdoc = previewHtml(cm.getValue());
    if (station) questAfterRun();
    setTimeout(function () { try { preview.focus(); } catch (e) { /* ignore */ } }, 50);
  }

  window.addEventListener('message', function (e) {
    if (e.source !== preview.contentWindow || !e.data) return;
    if (e.data.type === 'gd-store' && typeof e.data.key === 'string') {
      var data;
      try { data = JSON.parse(gameStore()); } catch (err) { data = {}; }
      data[e.data.key] = e.data.value;
      store(STORE_KEY, JSON.stringify(data));
      return;
    }
    if (e.data.type !== 'gd-error') return;
    var line = e.data.line ? e.data.line - lineOffset : 0;
    var hasLine = line >= 1 && line <= cm.lineCount();
    errorbar.textContent = (hasLine
      ? tr('errLine', { n: line, m: e.data.message })
      : tr('errNoLine', { m: e.data.message })) + (hasLine ? tr('errHint') : '');
    errorbar.hidden = false;
    clearErrorLine();
    if (hasLine) {
      lastErrorLine = line;
      errorLineHandle = cm.addLineClass(line - 1, 'background', 'cm-error-line');
    }
  });

  errorbar.addEventListener('click', function () {
    if (!lastErrorLine) return;
    showTab('code');
    cm.setCursor({ line: lastErrorLine - 1, ch: 0 });
    cm.scrollIntoView({ line: lastErrorLine - 1, ch: 0 }, 120);
    cm.focus();
  });

  /* ------------------------------------------------------------------ */
  /* Tweak panel: sliders and color pickers that edit the SETTINGS lines */
  /* ------------------------------------------------------------------ */
  var SETTING_LINE = /^(\s*\w+:\s*)(-?\d+(?:\.\d+)?|'#[0-9a-fA-F]{6}')(.*)$/;
  var tweakRunTimer = null;

  function findSettings() {
    var start = -1;
    var items = [];
    for (var i = 0; i < cm.lineCount(); i++) {
      var text = cm.getLine(i);
      if (start < 0) {
        if (/const\s+SETTINGS\s*=\s*\{/.test(text)) start = i;
        continue;
      }
      if (/^\}\s*;?/.test(text)) break;
      var m = SETTING_LINE.exec(text);
      if (!m) continue;
      var key = /(\w+):/.exec(m[1])[1];
      var comment = /\/\/\s*(.*)$/.exec(m[3]);
      var label = key;
      var min = null;
      var max = null;
      if (comment) {
        var body = comment[1];
        var range = /\[(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)\]/.exec(body);
        if (range) {
          min = parseFloat(range[1]);
          max = parseFloat(range[2]);
          body = body.replace(range[0], '');
        }
        var parts = body.split('|');
        var en = parts[0].trim();
        var es = (parts[1] || parts[0]).trim();
        label = (lang === 'es' ? es : en) || key;
      }
      var raw = m[2];
      var isColor = raw.charAt(0) === "'";
      items.push({
        line: i, key: key, label: label, isColor: isColor,
        value: isColor ? raw.slice(1, -1) : parseFloat(raw),
        decimal: !isColor && raw.indexOf('.') >= 0,
        min: min, max: max
      });
    }
    return items;
  }

  function writeSetting(lineNo, newRaw) {
    var text = cm.getLine(lineNo);
    var m = SETTING_LINE.exec(text);
    if (!m) return;
    var from = { line: lineNo, ch: m[1].length };
    var to = { line: lineNo, ch: m[1].length + m[2].length };
    cm.replaceRange(newRaw, from, to, 'tweak');
    clearTimeout(tweakRunTimer);
    tweakRunTimer = setTimeout(run, 450);
  }

  function renderTweak() {
    var panel = $('tweak');
    panel.textContent = '';
    var hint = document.createElement('p');
    hint.className = 'tweak-hint';
    hint.textContent = tr('tweakHint');
    panel.appendChild(hint);

    var items = findSettings();
    if (!items.length) {
      var empty = document.createElement('p');
      empty.className = 'tweak-empty';
      empty.textContent = tr('tweakEmpty');
      panel.appendChild(empty);
      return;
    }
    items.forEach(function (item, index) {
      var row = document.createElement('div');
      row.className = 'tweak-row';
      var id = 'tw-' + index;
      var label = document.createElement('label');
      label.htmlFor = id;
      label.textContent = item.label;
      var input = document.createElement('input');
      input.id = id;
      var out = document.createElement('output');
      out.htmlFor = id;

      if (item.isColor) {
        input.type = 'color';
        input.value = item.value;
        out.textContent = '';
        input.addEventListener('input', function () {
          writeSetting(item.line, "'" + input.value + "'");
        });
      } else {
        var min = item.min !== null ? item.min : 0;
        var max = item.max !== null ? item.max : Math.max(10, Math.ceil(item.value * 3));
        input.type = 'range';
        input.min = String(min);
        input.max = String(Math.max(max, item.value));
        input.step = item.decimal ? '0.1' : '1';
        input.value = String(item.value);
        out.textContent = String(item.value);
        input.addEventListener('input', function () {
          out.textContent = input.value;
          writeSetting(item.line, String(parseFloat(input.value)));
        });
      }
      row.appendChild(label);
      row.appendChild(input);
      row.appendChild(out);
      panel.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Tabs                                                                */
  /* ------------------------------------------------------------------ */
  function showTab(name) {
    var code = name === 'code';
    $('tab-code').classList.toggle('active', code);
    $('tab-tweak').classList.toggle('active', !code);
    $('tab-code').setAttribute('aria-selected', String(code));
    $('tab-tweak').setAttribute('aria-selected', String(!code));
    $('editor').hidden = !code;
    $('tweak').hidden = code;
    if (code) { cm.refresh(); } else { renderTweak(); }
  }
  $('tab-code').addEventListener('click', function () { showTab('code'); });
  $('tab-tweak').addEventListener('click', function () { showTab('tweak'); });

  /* ------------------------------------------------------------------ */
  /* Weeks: each one has its own saved slot                              */
  /* ------------------------------------------------------------------ */
  function populateWeeks() {
    var sel = $('week');
    sel.textContent = '';
    var add = function (value, text) {
      var o = document.createElement('option');
      o.value = value;
      o.textContent = text;
      sel.appendChild(o);
    };
    add('free', tr('weekFree'));
    COURSE.forEach(function (w) {
      add(String(w.n), tr('week') + ' ' + w.n + ': ' + w.title[lang] + (w.dlc ? ' (' + tr('bonus') + ')' : ''));
    });
    sel.value = slot;
  }

  function finishedFor(id) {
    if (id === 'free') return null;
    return id === '8' ? CHECK.complete : CHECK[String(Number(id) + 1)];
  }

  function switchSlot(id) {
    if (persist) store(currentKey(), cm.getValue());
    slot = id;
    store(SLOT_KEY, id);
    var code = store(currentKey()) || checkpointFor(id) || window.STARTER.game;
    cm.setValue(code);
    cm.clearHistory();
    $('btn-catchup').hidden = !finishedFor(id);
    if (!$('tweak').hidden) renderTweak();
    run();
  }

  function refreshRestore() { $('btn-restore').hidden = !store(backupKey()); }

  // Swap the current code with the saved backup. Doing it twice undoes it.
  $('btn-restore').addEventListener('click', function () {
    var saved = store(backupKey());
    if (!saved) return;
    store(backupKey(), cm.getValue());
    cm.setValue(saved);
    store(currentKey(), saved);
    if (!$('tweak').hidden) renderTweak();
    run();
    toast(tr('restoredSwap'));
  });

  $('week').addEventListener('change', function () { switchSlot($('week').value); refreshRestore(); });

  $('btn-catchup').addEventListener('click', function () {
    var done = finishedFor(slot);
    if (!done || !window.confirm(tr('catchUpConfirm'))) return;
    store(backupKey(), cm.getValue());
    refreshRestore();
    cm.setValue(done);
    store(currentKey(), done);
    if (!$('tweak').hidden) renderTweak();
    run();
    toast(tr('caughtUp'), tr('restoreBtn'), function () {
      cm.setValue(store(backupKey()));
      store(currentKey(), cm.getValue());
      if (!$('tweak').hidden) renderTweak();
      run();
      toast(tr('restored'));
    });
  });

  /* ------------------------------------------------------------------ */
  /* Buttons                                                             */
  /* ------------------------------------------------------------------ */
  $('btn-run').addEventListener('click', run);

  $('btn-reset').addEventListener('click', function () {
    if (!window.confirm(tr('resetConfirm'))) return;
    cm.setValue(checkpointFor(slot) || window.STARTER.game);
    store(currentKey(), cm.getValue());
    if (!$('tweak').hidden) renderTweak();
    run();
  });

  $('btn-font-up').addEventListener('click', function () {
    fontSize = Math.min(28, fontSize + 1); store(FONT_KEY, String(fontSize)); applyFont();
  });
  $('btn-font-down').addEventListener('click', function () {
    fontSize = Math.max(11, fontSize - 1); store(FONT_KEY, String(fontSize)); applyFont();
  });

  $('lang').addEventListener('change', function () {
    lang = $('lang').value;
    store(LANG_KEY, lang);
    applyLanguage();
    if (!$('tweak').hidden) renderTweak();
    if (station) renderQuest();
    run();
  });

  var shareDialog = $('share-dialog');
  $('btn-share').addEventListener('click', function () {
    encodeCode(cm.getValue()).then(function (packed) {
      var url = window.location.href.split('#')[0] + '#p=' + packed;
      $('share-url').value = url;
      if (url.length > 8000) toast(tr('linkTooLong'));
      if (shareDialog.showModal) shareDialog.showModal(); else shareDialog.setAttribute('open', '');
      $('share-url').select();
    });
  });
  $('share-copy').addEventListener('click', function () {
    var input = $('share-url');
    input.select();
    var done = function () { toast(tr('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(done, function () {
        document.execCommand('copy'); done();
      });
    } else {
      document.execCommand('copy'); done();
    }
  });
  $('share-close').addEventListener('click', function () { shareDialog.close(); });

  // Plain code file: the best backup, and what you open in a text editor like VS Code.
  $('code-download').addEventListener('click', function () {
    download('glitch-defenders-week-' + slot + '.js', cm.getValue(), 'text/javascript');
    toast(tr('codeSaved'));
  });
  $('code-open').addEventListener('change', function () {
    var file = $('code-open').files && $('code-open').files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      if (!/\bPhaser\b/.test(text) || text.length > 400000) { toast(tr('codeBad')); return; }
      if (persist) store(backupKey(), cm.getValue());
      cm.setValue(text.replace(/\r\n/g, '\n'));
      if (persist) store(currentKey(), cm.getValue());
      refreshRestore();
      if (!$('tweak').hidden) renderTweak();
      shareDialog.close();
      run();
      toast(tr('codeOpened'));
    };
    reader.readAsText(file);
    $('code-open').value = '';
  });

  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'text/plain' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // "Save file": one self-contained .html that runs anywhere, even offline.
  $('btn-export').addEventListener('click', function () {
    var html = '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>My Glitch Defenders game</title>' +
      '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden;touch-action:none;' +
      'user-select:none;-webkit-user-select:none}#game{width:100%;height:100%}</style></head><body>' +
      '<div id="game"></div><script>window.LANG=' + JSON.stringify(lang) + ';<\/script>' +
      '<script>' + inline(window.RUNTIME.phaser) + '<\/script>' +
      '<script>' + inline(window.RUNTIME.kit) + '<\/script>' +
      '<script>\n' + inline(cm.getValue()) + '\n<\/script></body></html>';
    download('my-glitch-defenders-game.html', html, 'text/html');
    toast(tr('exported'));
  });

  /* ------------------------------------------------------------------ */
  /* Starting up: normal, or opened from a share link                    */
  /* ------------------------------------------------------------------ */
  function startFromHash() {
    var m = /^#([pc])=(.+)$/.exec(window.location.hash);
    if (!m) { run(); return; }
    decodeCode(m[2]).then(function (code) {
      if (m[1] === 'p') {
        // Play-only view for someone who just wants to play.
        persist = false;
        document.body.classList.add('play-only');
        var link = $('edit-link');
        link.hidden = false;
        link.addEventListener('click', function (ev) {
          ev.preventDefault();
          openShared(code);
        });
        cm.setValue(code);
        run();
      } else {
        openShared(code);
      }
    }).catch(function () { run(); });
  }

  // Open someone else's game for editing, but never lose the student's own work.
  function openShared(code) {
    var mine = store(currentKey());
    if (mine && mine !== code) store(backupKey(), mine);
    refreshRestore();
    persist = true;
    document.body.classList.remove('play-only');
    $('edit-link').hidden = true;
    history.replaceState(null, '', window.location.pathname + window.location.search);
    cm.setValue(code);
    store(currentKey(), code);
    cm.refresh();
    run();
    if (store(backupKey())) {
      toast(tr('loadedShared'), tr('restoreBtn'), function () {
        cm.setValue(store(backupKey()));
        store(currentKey(), cm.getValue());
        if (!$('tweak').hidden) renderTweak();
        run();
        toast(tr('restored'));
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Station mode (?station=1): a guided 10-minute visit for STEAM night */
  /* Nothing is saved. "Next player" puts everything back to the start.  */
  /* ------------------------------------------------------------------ */
  var QUESTS = 4;
  var questIndex = 0;
  var questDone = [];
  var questLine = null;
  var questOriginal = null;
  var questAdvance = null;

  function clearQuestLine() {
    if (questLine !== null) { cm.removeLineClass(questLine, 'background', 'cm-quest-line'); questLine = null; }
  }

  function renderQuest() {
    var steps = $('quest-steps');
    steps.textContent = '';
    for (var i = 0; i < QUESTS; i++) {
      var li = document.createElement('li');
      li.textContent = questDone[i] ? '✓' : String(i + 1);
      if (i === questIndex) li.className = 'now';
      else if (questDone[i]) li.className = 'done';
      steps.appendChild(li);
    }
    $('quest-title').textContent = tr('q' + (questIndex + 1) + 't');
    $('quest-text').textContent = tr('q' + (questIndex + 1) + 'x');
    $('quest-next').hidden = questIndex === QUESTS - 1;
    $('quest-next').textContent = tr('questNext');
    $('quest').classList.toggle('pulse', !!questDone[questIndex] && questIndex < QUESTS - 1);
  }

  function setQuest(i) {
    clearTimeout(questAdvance);
    clearQuestLine();
    questIndex = i;
    if (i === 0 || i === 3) {
      showTab('tweak');
    } else if (i === 1) {
      showTab('tweak');
    } else if (i === 2) {
      showTab('code');
      var item = findSettings().filter(function (s) { return s.key === 'fireDelay'; })[0];
      if (item) {
        var text = cm.getLine(item.line);
        var m = SETTING_LINE.exec(text);
        var from = { line: item.line, ch: m[1].length };
        var to = { line: item.line, ch: m[1].length + m[2].length };
        questOriginal = m[2];
        questLine = item.line;
        cm.addLineClass(item.line, 'background', 'cm-quest-line');
        cm.scrollIntoView({ line: item.line, ch: 0 }, 140);
        cm.focus();
        cm.setSelection(from, to);
      }
    }
    renderQuest();
  }

  function questAfterRun() {
    if (questIndex !== 2 || questLine === null || questDone[2]) return;
    var m = SETTING_LINE.exec(cm.getLine(questLine) || '');
    if (m && m[2] !== questOriginal) {
      questDone[2] = true;
      toast(tr('q3ok'));
      renderQuest();
      questAdvance = setTimeout(function () { questDone[2] = true; setQuest(3); }, 2200);
    }
  }

  cm.on('change', function (inst, change) {
    if (station && change.origin === 'tweak' && questIndex === 1 && !questDone[1]) {
      questDone[1] = true;
      renderQuest();
    }
  });

  function nextPlayer() {
    clearTimeout(questAdvance);
    clearTimeout(tweakRunTimer);
    questDone = [];
    cm.setValue(CHECK.free || window.STARTER.game);
    cm.clearHistory();
    clearErrorLine();
    errorbar.hidden = true;
    setQuest(0);
    run();
  }

  $('quest-next').addEventListener('click', function () {
    questDone[questIndex] = true;
    setQuest(Math.min(QUESTS - 1, questIndex + 1));
  });
  $('btn-nextplayer').addEventListener('click', nextPlayer);

  $('btn-catchup').hidden = !finishedFor(slot);
  refreshRestore();
  applyLanguage();
  showTab('code');
  if (station) {
    $('quest').hidden = false;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setQuest(0);
    run();
  } else {
    startFromHash();
  }
})();
