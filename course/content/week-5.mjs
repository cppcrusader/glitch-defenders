// Week 5 — Level up / Sube de nivel
// Steps are written. Prose sections follow the shape of week-1.mjs.

const MARKER = '// New methods go below this line.';

export default {
  n: 5,
  dlc: false,
  minutes: 60,
  title: { en: 'Level up', es: 'Sube de nivel' },
  tagline: {
    en: 'Upgrades, sound and the details that make a game feel good.',
    es: 'Mejoras, sonido y los detalles que hacen que un juego se sienta bien.',
  },

  hook: {
    en: 'Your game works, but does it feel good? Think about your favorite game. The boom when something explodes, the screen shaking when you get hit, the "ding" when you level up. Today you add the things that turn a project into a game people want to play again. You will also build the upgrade screen: pop enough glitches and the game stops so you can choose how your hero gets stronger.',
    es: 'Tu juego funciona, pero ¿se siente bien? Piensa en tu juego favorito. El estallido cuando algo explota, la pantalla que tiembla cuando te golpean, el "ding" al subir de nivel. Hoy agregas lo que convierte un proyecto en un juego que la gente quiere volver a jugar. También construyes la pantalla de mejoras: haz explotar suficientes glitches y el juego se detiene para que elijas cómo se hace más fuerte tu héroe.',
  },

  goals: {
    en: [
      'Add sound to the game with a helper function.',
      'Explain what a level-up does: count kills, pause, offer a choice, then continue.',
      'Read a long block of pasted code and find the upgrades list, the shuffle and the cards.',
      'Describe three things that make a game "feel" good, and tune them.',
    ],
    es: [
      'Agregar sonido al juego con una función ayudante.',
      'Explicar qué hace subir de nivel: contar glitches, pausar, ofrecer una elección y continuar.',
      'Leer un bloque largo de código pegado y encontrar la lista de mejoras, la barajada y las cartas.',
      'Describir tres cosas que hacen que un juego "se sienta" bien, y ajustarlas.',
    ],
  },

  vocab: [
    { term: 'function', es: 'función', en_def: 'A named recipe of code you can use again and again, like playSound().', es_def: 'Una receta de código con nombre que puedes usar una y otra vez, como playSound().' },
    { term: 'array', es: 'lista (arreglo)', en_def: 'A list of things in order, like the upgrades list. The first item is number 0.', es_def: 'Una lista de cosas en orden, como la lista upgrades. El primer elemento es el número 0.' },
    { term: 'shuffle', es: 'barajar', en_def: 'To mix a list into a random order, like shuffling cards, so each level-up offers different choices.', es_def: 'Mezclar una lista en un orden al azar, como barajar cartas, para que cada subida de nivel ofrezca elecciones distintas.' },
    { term: 'game feel', es: 'sensación de juego', en_def: 'How a game feels to play: sound, screen shake, flashes and speed that make every action feel strong.', es_def: 'Cómo se siente jugar: el sonido, la sacudida de pantalla, los destellos y la velocidad que hacen que cada acción se sienta fuerte.' },
  ],

  steps: [
    {
      id: 'settings',
      mode: 'type',
      title: { en: 'Two last settings', es: 'Dos últimos ajustes' },
      text: {
        en: 'How many glitches you need to pop per level, and a switch for sound (1 is on, 0 is off).',
        es: 'Cuántos glitches debes hacer explotar por nivel y un interruptor para el sonido (1 es sí, 0 es no).',
      },
      edits: [
        {
          insertAfter: 'spawnDelay: 1100,',
          code: '  killsPerLevel: 8,    // Glitches needed to level up | Glitches para subir de nivel [3-20]',
        },
        {
          insertAfter: 'killsPerLevel: 8,',
          code: '  sound: 1,            // Sound: 1 on, 0 off | Sonido: 1 sí, 0 no [0-1]',
        },
      ],
    },
    {
      id: 'sound',
      mode: 'type',
      title: { en: 'Add sound', es: 'Agrega sonido' },
      text: {
        en: 'The sounds are made from scratch by the browser, so there are no files to download. Add a small helper function, then call it when something happens. A function is a named recipe you can use again and again.',
        es: 'Los sonidos los fabrica el navegador desde cero, así que no hay archivos que descargar. Agrega una pequeña función ayudante y llámala cuando pase algo. Una función es una receta con nombre que puedes usar una y otra vez.',
      },
      edits: [
        {
          insertBefore: '// ===== THE GAME / EL JUEGO =====',
          code:
            '// Plays a sound if sound is on. / Reproduce un sonido si el sonido está activado.\n' +
            'function playSound(name) {\n' +
            '  if (SETTINGS.sound) Kit.Sfx.play(name);\n' +
            '}\n',
        },
        {
          insertAfter: 'this.physics.velocityFromRotation(angle, SETTINGS.bulletSpeed, bullet.body.velocity);',
          code: "    playSound('shoot');",
        },
        {
          insertAfter: '      this.pop.explode(10, glitch.x, glitch.y);\n      glitch.destroy();',
          code: "      playSound('pop');",
        },
        {
          insertAfter: 'this.cameras.main.shake(140, 0.006);',
          code: "    playSound('hurt');",
        },
        {
          insertAfter: 'this.spawner.delay = Math.max(300, SETTINGS.spawnDelay * Math.pow(0.9, this.wave - 1));',
          code: "    playSound('wave');",
        },
        {
          insertAfter: 'this.hero.setTint(0xff5555);',
          code: "    playSound('gameover');",
        },
      ],
      result: {
        en: 'Press Run (turn your volume up a little). Every shot, pop, hit and wave has a sound.',
        es: 'Presiona Ejecutar (sube un poco el volumen). Cada disparo, explosión, golpe y oleada tiene su sonido.',
      },
    },
    {
      id: 'level-state',
      mode: 'type',
      title: { en: 'Track kills and levels', es: 'Lleva la cuenta de glitches y niveles' },
      text: {
        en: 'Four new variables: how many glitches you popped this level, which level you are on, how many you need for the next one, and a flag that pauses the game while you choose an upgrade.',
        es: 'Cuatro variables nuevas: cuántos glitches has hecho explotar en este nivel, en qué nivel estás, cuántos necesitas para el siguiente y una bandera que pausa el juego mientras eliges una mejora.',
      },
      edits: [
        {
          insertAfter: 'this.gameIsOver = false;',
          code:
            '    this.kills = 0;\n' +
            '    this.level = 1;\n' +
            '    this.killsToLevel = SETTINGS.killsPerLevel;\n' +
            '    this.choosingUpgrade = false;',
        },
        {
          insertAfter: "this.waveText = this.add.text(W / 2, 10, '', style).setOrigin(0.5, 0).setDepth(20);",
          code:
            "    this.levelText = this.add.text(14, 36, '', { ...style, fontSize: '16px', color: '#b8c4ff' }).setDepth(20);\n" +
            '    this.hintText = this.add.text(W / 2, H - 18, words.hint,\n' +
            "      { ...style, fontSize: '15px', color: '#b8c4ff' }).setOrigin(0.5, 1).setDepth(20);\n" +
            '    this.tweens.add({ targets: this.hintText, alpha: 0, delay: 6000, duration: 1500 });',
        },
        {
          insertAfter: "this.waveText.setText(words.wave + ' ' + this.wave);",
          code: "    this.levelText.setText(words.level + ' ' + this.level + '   ' + this.kills + '/' + this.killsToLevel);",
        },
      ],
    },
    {
      id: 'level-up',
      mode: 'paste',
      title: { en: 'The level-up screen', es: 'La pantalla de subir de nivel' },
      text: {
        en: 'Every time you pop enough glitches, the game pauses and shows three upgrade cards. This is the longest piece of code in the course, so paste it in. Then read it slowly: it makes a list of upgrades (each one a label plus a function that changes stats), shuffles it, and draws the first three as cards you can tap or choose with the 1, 2, 3 keys.',
        es: 'Cada vez que haces explotar suficientes glitches, el juego se pausa y muestra tres cartas de mejora. Es el trozo de código más largo del curso, así que pégalo. Luego léelo despacio: crea una lista de mejoras (cada una con un nombre y una función que cambia stats), la baraja y dibuja las primeras tres como cartas que puedes tocar o elegir con las teclas 1, 2, 3.',
      },
      edits: [
        {
          insertAfter: '      this.score += 10;',
          code:
            '      this.kills += 1;\n' +
            '      if (this.kills >= this.killsToLevel) this.levelUp();',
        },
        {
          replace: {
            from: 'update(time) {\n    if (this.gameIsOver) return;',
            to: 'update(time) {\n    if (this.gameIsOver || this.choosingUpgrade) return;',
          },
        },
        {
          replace: {
            from: 'if (this.gameIsOver || this.time.now < this.invulnerableUntil) return;',
            to: 'if (this.gameIsOver || this.choosingUpgrade || this.time.now < this.invulnerableUntil) return;',
          },
        },
        {
          replace: {
            from: 'spawnGlitch() {\n    if (this.gameIsOver) return;',
            to: 'spawnGlitch() {\n    if (this.gameIsOver || this.choosingUpgrade) return;',
          },
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // Pause and pick an upgrade. / Pausa y elige una mejora.\n' +
            '  levelUp() {\n' +
            '    this.kills = 0;\n' +
            '    this.level += 1;\n' +
            '    this.killsToLevel = Math.round(this.killsToLevel * 1.25);\n' +
            '    this.choosingUpgrade = true;\n' +
            '    this.physics.pause();\n' +
            '    this.spawner.paused = true;\n' +
            '    this.waveTimer.paused = true;\n' +
            '    this.hero.setVelocity(0, 0);\n' +
            "    playSound('levelup');\n" +
            '\n' +
            '    const W = this.scale.width;\n' +
            '    const H = this.scale.height;\n' +
            '    const ui = this.add.container(0, 0).setDepth(100);\n' +
            '    ui.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.6));\n' +
            '    ui.add(this.add.text(W / 2, 90, words.levelUp,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '32px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5));\n" +
            '\n' +
            '    const upgrades = [\n' +
            '      { label: words.fire, apply: () => { this.stats.fireDelay = Math.max(90, this.stats.fireDelay * 0.8); } },\n' +
            '      { label: words.damage, apply: () => { this.stats.damage += 1; } },\n' +
            '      { label: words.speed, apply: () => { this.stats.speed *= 1.15; } },\n' +
            '      { label: words.heal, apply: () => { this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 2); } },\n' +
            '    ];\n' +
            '    const choices = Phaser.Utils.Array.Shuffle(upgrades).slice(0, 3);\n' +
            '\n' +
            '    let chosen = false;\n' +
            '    const pick = (upgrade) => {\n' +
            '      if (chosen) return;\n' +
            '      chosen = true;\n' +
            '      upgrade.apply();\n' +
            '      ui.destroy();\n' +
            "      this.input.keyboard.off('keydown-ONE');\n" +
            "      this.input.keyboard.off('keydown-TWO');\n" +
            "      this.input.keyboard.off('keydown-THREE');\n" +
            '      this.physics.resume();\n' +
            '      this.spawner.paused = false;\n' +
            '      this.waveTimer.paused = false;\n' +
            '      this.choosingUpgrade = false;\n' +
            '      this.refreshHud();\n' +
            '    };\n' +
            '\n' +
            '    choices.forEach((upgrade, i) => {\n' +
            '      const x = W / 2 + (i - 1) * 230;\n' +
            '      const card = this.add.rectangle(x, H / 2 + 10, 200, 150, 0x2b2160)\n' +
            '        .setStrokeStyle(3, color(SETTINGS.heroColor))\n' +
            '        .setInteractive({ useHandCursor: true });\n' +
            '      const number = this.add.text(x, H / 2 - 40, String(i + 1),\n' +
            "        { fontFamily: 'system-ui, sans-serif', fontSize: '36px', color: SETTINGS.heroColor }).setOrigin(0.5);\n" +
            '      const label = this.add.text(x, H / 2 + 25, upgrade.label,\n' +
            "        { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#ffffff', align: 'center',\n" +
            '          wordWrap: { width: 170 } }).setOrigin(0.5);\n' +
            "      card.on('pointerover', () => card.setFillStyle(0x40328a));\n" +
            "      card.on('pointerout', () => card.setFillStyle(0x2b2160));\n" +
            "      card.on('pointerdown', () => pick(upgrade));\n" +
            '      ui.add([card, number, label]);\n' +
            '    });\n' +
            "    this.input.keyboard.on('keydown-ONE', () => pick(choices[0]));\n" +
            "    this.input.keyboard.on('keydown-TWO', () => choices[1] && pick(choices[1]));\n" +
            "    this.input.keyboard.on('keydown-THREE', () => choices[2] && pick(choices[2]));\n" +
            '  }',
        },
      ],
      result: {
        en: 'Press Run and pop 8 glitches. The game pauses and you pick an upgrade. Which one makes you the strongest?',
        es: 'Presiona Ejecutar y haz explotar 8 glitches. El juego se pausa y eliges una mejora. ¿Cuál te hace más fuerte?',
      },
    },
    {
      id: 'level-sound',
      mode: 'type',
      title: { en: 'Polish: a final detail', es: 'Pulido: un último detalle' },
      text: {
        en: 'There is no new code to type in this step. Small details make a game feel finished, and your game already has many. The level-up screen plays a fanfare. Check that your game has: screen shake when hit, a flash when a glitch is hit, a fading hint at the start, a banner for each wave, and sound everywhere. Playtest it for a full minute and notice what feels good.',
        es: 'En este paso no hay código nuevo que escribir. Los pequeños detalles hacen que un juego se sienta terminado, y tu juego ya tiene muchos. La pantalla de subir de nivel reproduce una fanfarria. Comprueba que tu juego tiene: sacudida de pantalla al recibir golpes, un destello cuando golpeas a un glitch, una pista que se desvanece al inicio, un cartel en cada oleada y sonido en todas partes. Pruébalo un minuto completo y fíjate qué se siente bien.',
      },
      edits: [],
    },
  ],

  tweaks: {
    en: [
      'In SETTINGS, set killsPerLevel to 3, then to 20. Press Run each time. How does the game change? Which number gives you a level-up at a good moment?',
      'Set sound to 0 and play for 30 seconds. Then set it back to 1. What did you miss? (You can also drag the sound slider in the Tweak tab.)',
      'Try fireDelay at 150, then at 900. Now try the other numbers together: a fast blaster with a high killsPerLevel, or a slow blaster with a low one.',
      'Change heroHealth and glitchSpeed to make the game easier for a younger sibling or friend. Can they get to Level 3?',
    ],
    es: [
      'En SETTINGS, cambia killsPerLevel a 3 y luego a 20. Presiona Ejecutar cada vez. ¿Cómo cambia el juego? ¿Qué número te da una subida de nivel en un buen momento?',
      'Pon sound en 0 y juega 30 segundos. Luego vuelve a ponerlo en 1. ¿Qué extrañaste? (También puedes mover el control de sound en la pestaña Ajustes.)',
      'Prueba fireDelay en 150 y luego en 900. Ahora combina los otros números: un blaster rápido con un killsPerLevel alto, o un blaster lento con uno bajo.',
      'Cambia heroHealth y glitchSpeed para hacer el juego más fácil para un hermano menor o un amigo. ¿Puede llegar al Nivel 3?',
    ],
  },

  makeItYours: {
    en: [
      'Make it shake. Find this.cameras.main.shake(140, 0.006) in onGlitchHitsHero. The first number is how long (in milliseconds), the second is how strong. Try 300 and 0.02, then 60 and 0.002. Too much shake makes players dizzy: find the best number.',
      'Swap the sounds. Find the playSound(\'pop\') line and try a different name: \'shoot\', \'hurt\', \'levelup\', \'wave\' or \'gameover\'. Does a deeper sound make explosions feel bigger?',
      'Make explosions bigger. In onBulletHitsGlitch, find this.pop.explode(10, glitch.x, glitch.y) and change the 10 to 30. More sparks means more "boom".',
      'Change the hit flash. A glitch flashes white when it is hit: find setTintFill(0xffffff) and the 60 in delayedCall(60, ...). Try a longer flash (150) or a different color.',
      'Rename the upgrades. Rewrite fire, damage, speed and heal (and levelUp) in the TEXT block, in English and Spanish. Make the cards sound like power-ups from your own game.',
    ],
    es: [
      'Hazlo temblar. Busca this.cameras.main.shake(140, 0.006) en onGlitchHitsHero. El primer número es cuánto dura (en milisegundos), el segundo es qué tan fuerte. Prueba 300 y 0.02, luego 60 y 0.002. Demasiada sacudida marea a los jugadores: encuentra el mejor número.',
      'Cambia los sonidos. Busca la línea playSound(\'pop\') y prueba otro nombre: \'shoot\', \'hurt\', \'levelup\', \'wave\' o \'gameover\'. ¿Un sonido más grave hace que las explosiones se sientan más grandes?',
      'Haz explosiones más grandes. En onBulletHitsGlitch, busca this.pop.explode(10, glitch.x, glitch.y) y cambia el 10 por 30. Más chispas es más "pum".',
      'Cambia el destello al golpear. Un glitch brilla en blanco cuando lo golpean: busca setTintFill(0xffffff) y el 60 en delayedCall(60, ...). Prueba un destello más largo (150) o de otro color.',
      'Ponle otro nombre a las mejoras. Reescribe fire, damage, speed y heal (y levelUp) en el bloque TEXT, en inglés y en español. Haz que las cartas suenen a poderes de tu propio juego.',
    ],
  },

  stretch: {
    en: [
      'Add a fifth upgrade. (Hint: in levelUp(), find the upgrades list. Copy one line, give it a new label (plain text in quotes is fine) and change what apply does. For extra hearts, think about this.stats.maxHealth and this.stats.health.)',
      'Make levels take longer and longer, or stay the same. (Hint: find where levelUp() sets this.killsToLevel. The 1.25 makes each level need about a quarter more kills. What would 1 do? What about 2?)',
      'Add a little shake when a glitch pops, so kills feel crunchy. (Hint: inside the if (glitch.hp <= 0) block in onBulletHitsGlitch, call this.cameras.main.shake(...) with a small time and a very small strength.)',
    ],
    es: [
      'Agrega una quinta mejora. (Pista: en levelUp(), busca la lista upgrades. Copia una línea, dale un label nuevo (texto simple entre comillas sirve) y cambia lo que hace apply. Para corazones extra, piensa en this.stats.maxHealth y this.stats.health.)',
      'Haz que los niveles tarden cada vez más, o que sigan igual. (Pista: busca dónde levelUp() cambia this.killsToLevel. El 1.25 hace que cada nivel necesite como una cuarta parte más de glitches. ¿Qué haría un 1? ¿Y un 2?)',
      'Agrega una pequeña sacudida cuando un glitch explota, para que se sienta crujiente. (Pista: dentro del bloque if (glitch.hp <= 0) en onBulletHitsGlitch, llama a this.cameras.main.shake(...) con un tiempo pequeño y una fuerza muy pequeña.)',
    ],
  },

  debugTip: {
    en: 'No sound? Check that sound is 1 in SETTINGS and that your device volume is up. Some browsers keep sound off until you tap or click the game once. Frozen at level-up and nothing happens when you choose? You probably missed part of the pasted levelUp() block: check it ends with a closing } and that all of it is inside the class. If you are stuck, press "Catch up" to load this week\'s finished code. Your own code is kept safe, and there is an undo button.',
    es: '¿No hay sonido? Revisa que sound sea 1 en SETTINGS y que el volumen de tu dispositivo esté alto. Algunos navegadores mantienen el sonido apagado hasta que toques o hagas clic en el juego una vez. ¿Se congela al subir de nivel y no pasa nada al elegir? Probablemente falta una parte del bloque levelUp() que pegaste: revisa que termine con una } de cierre y que todo esté dentro de la clase. Si te atascas, presiona "Ponerme al día" para cargar el código terminado de esta semana. Tu propio código queda a salvo y hay un botón para deshacer.',
  },

  sections: [
    {
      title: { en: 'Read the level-up code', es: 'Lee el código de subir de nivel' },
      items: {
        en: [
          'This is the longest block in the course. Do not read it all at once. Split it into five small jobs: (1) pause the game, (2) draw a dark screen and a title, (3) make the upgrades list, (4) shuffle it and take three, (5) draw the cards and listen for taps and keys.',
          'Find the upgrades list. Each line has a label (the words on the card) and apply (a small function that changes this.stats). Which line gives you more health? Which one makes you faster?',
          'Find Phaser.Utils.Array.Shuffle(upgrades).slice(0, 3). Shuffle mixes the list, and slice(0, 3) keeps just the first three. That is why you see different cards each time.',
          'Find choices.forEach. It runs once for each card. Notice x = W / 2 + (i - 1) * 230: each card sits 230 pixels from the last one. Change 230 and see what happens.',
          'Find pick. It runs the upgrade, destroys the cards and un-pauses everything. The line let chosen = false is a boolean that stops a double tap from picking two upgrades.',
        ],
        es: [
          'Este es el bloque más largo del curso. No lo leas todo de una vez. Divídelo en cinco trabajos pequeños: (1) pausar el juego, (2) dibujar una pantalla oscura y un título, (3) crear la lista de mejoras, (4) barajarla y tomar tres, (5) dibujar las cartas y escuchar toques y teclas.',
          'Encuentra la lista upgrades. Cada línea tiene un label (las palabras de la carta) y apply (una pequeña función que cambia this.stats). ¿Qué línea te da más vida? ¿Cuál te hace más rápido?',
          'Encuentra Phaser.Utils.Array.Shuffle(upgrades).slice(0, 3). Shuffle mezcla la lista y slice(0, 3) se queda solo con las primeras tres. Por eso ves cartas distintas cada vez.',
          'Encuentra choices.forEach. Se ejecuta una vez por cada carta. Fíjate en x = W / 2 + (i - 1) * 230: cada carta queda a 230 píxeles de la anterior. Cambia el 230 y mira qué pasa.',
          'Encuentra pick. Ejecuta la mejora, destruye las cartas y reanuda todo. La línea let chosen = false es un booleano que evita que un doble toque elija dos mejoras.',
        ],
      },
    },
    {
      title: { en: 'Playtest like a game designer', es: 'Prueba como un diseñador de juegos' },
      items: {
        en: [
          'Swap seats with a partner and watch them play for one minute without saying anything. When do they smile? When do they look confused?',
          'Ask: "Did you ever want to quit? Was it too hard or too boring?" Then change one number to fix it.',
          'Ask: "Which upgrade did you pick most? Is one too strong?" A good game makes every choice tempting.',
          'Play once with sound off and once with sound on. Notice how much of the "fun" was sound.',
        ],
        es: [
          'Cambia de lugar con un compañero y míralo jugar un minuto sin decir nada. ¿Cuándo sonríe? ¿Cuándo se ve confundido?',
          'Pregunta: "¿Alguna vez quisiste dejarlo? ¿Era muy difícil o muy aburrido?" Luego cambia un número para arreglarlo.',
          'Pregunta: "¿Qué mejora elegiste más? ¿Alguna es demasiado fuerte?" Un buen juego hace que todas las opciones sean tentadoras.',
          'Juega una vez sin sonido y otra con sonido. Fíjate cuánto de la "diversión" era el sonido.',
        ],
      },
    },
  ],

  facilitator: {
    en: {
      before: [
        'Play the finished game yourself ("Catch up" on a spare device) for two minutes. Reach a level-up and look at the three cards. Check that your device volume works. Sound can surprise a quiet room, so warn students.',
        'Students who missed last week should pick Week 5 in the week picker. It starts from the finished week-4 code. "Catch up" is for when they get stuck: it loads this week\'s finished code and keeps their own safe.',
        'The level-up step is a long paste. Plan time to read it together in five small jobs (see the Read the level-up code box) before anyone presses Run.',
        'Pair students for the playtest. Tablet-only students can use the Tweak tab for killsPerLevel, fireDelay and sound, and are great playtesters and game designers. Cards can be tapped. Keys 1, 2 and 3 are optional.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: play with sound off for 30 seconds, then with sound on. Ask: "which was more fun, and why?" Introduce the idea of game feel.' },
        { min: '5–15', text: 'Settings and sound. Add killsPerLevel and sound, then the playSound() helper and the five calls. Run it and listen.' },
        { min: '15–35', text: 'Level tracking, then the level-up paste. Read the pasted code as a class in five small jobs. Then run it, reach Level 2 and compare the three cards each student sees.' },
        { min: '35–42', text: 'Polish checklist (the last step): shake, flash, hint fade, wave banner, sound. Everyone playtests for one full minute and notes what feels good.' },
        { min: '42–55', text: 'Make it yours: game feel. Tune shake, explosions, sounds, flash and upgrade names. Protect this time.' },
        { min: '55–60', text: 'Share: each pair demos one game feel change. Ask: "what did it change about how the game feels?" Preview week 6.' },
      ],
      talkingPoints: [
        'Game feel is "juice": the small effects that make an action feel powerful. A jump that squashes, a hit that shakes the screen, a coin that goes "ding". None of it changes the rules, but it changes everything about the fun.',
        'A function is a recipe. playSound() is one recipe we wrote once and use five times. If we change the recipe, every place that uses it changes.',
        'Upgrades are choices, and choices are what make players feel clever. Ask which upgrade they would pick when low on health, and why.',
        'The wave and level systems are two different clocks: waves count time, levels count kills. Both make the game harder, in different ways.',
      ],
      pitfalls: [
        'Sound surprises. Ask students to lower volume before the first Run, and remind them that headphones are fine. Some browsers wait for the first tap or click before they play any sound.',
        'The level-up paste goes wrong when part of it is missed. Closing braces matter. Use "Catch up" to compare.',
        'Students think "Repair +2" is broken when nothing happens at full health. It works, but there is nothing to repair. Great talking point about when an upgrade is useful.',
        'Fire rate has a floor. Faster blaster stops getting faster at fireDelay 90 on purpose. This is a design choice, not a bug.',
        'Too much shake. 0.05 or more makes the game unplayable. Encourage small steps and Run often.',
        'Spanish speakers and ELL students: upgrade names and the level-up title live in TEXT, so students can write the cards in their own words and language.',
      ],
      assess: [
        'Can the student explain what playSound() is and why we wrote it as a function?',
        'Can they find the upgrades list in the pasted levelUp() code and say what one entry does?',
        'Can they name two things that make the game feel better and show where they changed one?',
        'Did they playtest a partner\'s game and suggest one change?',
      ],
    },
    es: {
      before: [
        'Juega el juego terminado tú mismo ("Ponerme al día" en un dispositivo de repuesto) durante dos minutos. Llega a una subida de nivel y mira las tres cartas. Revisa que el volumen funcione. El sonido puede sorprender a un salón callado, así que avisa a los estudiantes.',
        'Quien no tenga el código de la semana pasada debe elegir la Semana 5 en el selector de semanas: empieza desde el código terminado de la semana 4. "Ponerme al día" es para cuando se atoran: carga el código terminado de esta semana y guarda el suyo a salvo.',
        'El paso de subir de nivel es un pegado largo. Reserva tiempo para leerlo juntos en cinco trabajos pequeños (mira la caja Lee el código de subir de nivel) antes de que alguien presione Ejecutar.',
        'Pon a los estudiantes en parejas para probar el juego. Quien solo tiene tableta puede usar la pestaña Ajustes para killsPerLevel, fireDelay y sound, y son excelentes probadores y diseñadores. Las cartas se pueden tocar. Las teclas 1, 2 y 3 son opcionales.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: juega 30 segundos sin sonido y luego con sonido. Pregunta: "¿cuál fue más divertido y por qué?" Presenta la idea de la sensación de juego.' },
        { min: '5–15', text: 'Ajustes y sonido. Agreguen killsPerLevel y sound, luego la función playSound() y las cinco llamadas. Ejecuten y escuchen.' },
        { min: '15–35', text: 'Conteo de niveles y luego el pegado de subir de nivel. Lean el código pegado en clase, en cinco trabajos pequeños. Luego ejecuten, lleguen al Nivel 2 y comparen las tres cartas que ve cada estudiante.' },
        { min: '35–42', text: 'Lista de pulido (el último paso): sacudida, destello, pista que se desvanece, cartel de oleada, sonido. Todos prueban el juego un minuto completo y anotan qué se siente bien.' },
        { min: '42–55', text: 'Hazlo tuyo: sensación de juego. Ajusten la sacudida, las explosiones, los sonidos, el destello y los nombres de las mejoras. Protege este tiempo.' },
        { min: '55–60', text: 'Compartir: cada pareja muestra un cambio de sensación de juego. Pregunta: "¿qué cambió en cómo se siente el juego?" Adelanta la semana 6.' },
      ],
      talkingPoints: [
        'La sensación de juego es el "jugo": los pequeños efectos que hacen que una acción se sienta poderosa. Un salto que se aplasta, un golpe que sacude la pantalla, una moneda que hace "ding". Nada cambia las reglas, pero cambia toda la diversión.',
        'Una función es una receta. playSound() es una receta que escribimos una vez y usamos cinco veces. Si cambiamos la receta, cambian todos los lugares donde se usa.',
        'Las mejoras son elecciones, y las elecciones hacen que el jugador se sienta astuto. Pregunta qué mejora elegirían con poca vida y por qué.',
        'Las oleadas y los niveles son dos relojes distintos: las oleadas cuentan tiempo, los niveles cuentan glitches. Los dos hacen el juego más difícil, de maneras distintas.',
      ],
      pitfalls: [
        'Sorpresas de sonido. Pide a los estudiantes que bajen el volumen antes del primer Ejecutar y recuérdales que pueden usar audífonos. Algunos navegadores esperan el primer toque o clic antes de reproducir sonido.',
        'El pegado de subir de nivel sale mal cuando falta una parte. Las llaves de cierre importan. Usa "Ponerme al día" para comparar.',
        'Los estudiantes creen que "Reparar +2" está roto cuando no pasa nada con la vida llena. Funciona, pero no hay nada que reparar. Es un buen tema para hablar de cuándo sirve una mejora.',
        'La velocidad de disparo tiene un límite. El blaster más rápido deja de acelerar en fireDelay 90 a propósito. Es una decisión de diseño, no un error.',
        'Demasiada sacudida. 0.05 o más hace el juego injugable. Anímalos a dar pasos pequeños y a ejecutar seguido.',
        'Hispanohablantes y estudiantes de inglés: los nombres de las mejoras y el título de subir de nivel viven en TEXT, así que pueden escribir las cartas con sus propias palabras y en su idioma.',
      ],
      assess: [
        '¿Puede el estudiante explicar qué es playSound() y por qué la escribimos como una función?',
        '¿Puede encontrar la lista upgrades en el código pegado de levelUp() y decir qué hace una de sus entradas?',
        '¿Puede nombrar dos cosas que hacen que el juego se sienta mejor y mostrar dónde cambió una?',
        '¿Probó el juego de un compañero y sugirió un cambio?',
      ],
    },
  },
};
