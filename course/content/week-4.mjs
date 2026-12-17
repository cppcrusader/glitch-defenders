// Week 4 — Survive / Sobrevive
// Steps are written. Prose sections follow the shape of week-1.mjs.

const MARKER = '// New methods go below this line.';

export default {
  n: 4,
  dlc: false,
  minutes: 60,
  title: { en: 'Survive', es: 'Sobrevive' },
  tagline: {
    en: 'Waves, a health display, a score and a real game over.',
    es: 'Oleadas, un indicador de vida, puntos y un fin de juego de verdad.',
  },

  hook: {
    en: 'Right now, when your hero runs out of health the game just snaps back to the start. No score, no drama, no "GLITCHED!". Today the game gets a memory and a scoreboard. You will track the score, show your hearts, send harder and harder waves, and build a real game over screen. Then you will rewrite the words so the game sounds like you.',
    es: 'Ahora mismo, cuando tu héroe se queda sin vida, el juego simplemente vuelve a empezar. Sin puntos, sin drama, sin "¡GLITCHEADO!". Hoy el juego gana memoria y un marcador. Vas a llevar los puntos, mostrar tus corazones, mandar oleadas cada vez más difíciles y crear una pantalla de fin de juego de verdad. Después vas a reescribir las palabras para que el juego suene como tú.',
  },

  goals: {
    en: [
      'Show score, wave and health on the screen.',
      'Explain what a boolean like gameIsOver does.',
      'Read a long block of pasted code and point out the parts you already know.',
      'Describe how waves make the game harder over time.',
      'Change the words in the TEXT block, in English or Spanish.',
    ],
    es: [
      'Mostrar los puntos, la oleada y la vida en la pantalla.',
      'Explicar qué hace una variable booleana como gameIsOver.',
      'Leer un bloque largo de código pegado y señalar las partes que ya conoces.',
      'Describir cómo las oleadas hacen el juego más difícil con el tiempo.',
      'Cambiar las palabras del bloque TEXT, en inglés o en español.',
    ],
  },

  vocab: [
    { term: 'HUD', es: 'HUD (indicadores en pantalla)', en_def: 'The score, hearts and other info drawn on top of the game so the player can see it.', es_def: 'Los puntos, corazones y demás información dibujada encima del juego para que el jugador la vea.' },
    { term: 'boolean', es: 'booleano', en_def: 'A variable that is only ever true or false, like gameIsOver.', es_def: 'Una variable que solo puede ser verdadero o falso, como gameIsOver.' },
    { term: 'string', es: 'cadena de texto', en_def: 'Text inside quotes, like \'Wave\'. You can join strings with + or repeat them with repeat().', es_def: 'Texto entre comillas, como \'Oleada\'. Puedes unir cadenas con + o repetirlas con repeat().' },
    { term: 'difficulty scaling', es: 'escalar la dificultad', en_def: 'Making a game a little harder as the player goes on, so it stays exciting.', es_def: 'Hacer el juego un poco más difícil a medida que el jugador avanza, para que siga siendo emocionante.' },
  ],

  steps: [
    {
      id: 'words',
      mode: 'paste',
      title: { en: 'Add the words', es: 'Agrega las palabras' },
      text: {
        en: 'All the text the player sees lives in one place, in English and Spanish. Paste this block above the PIXEL ART header. Later you can change any word you like to make the game sound like you.',
        es: 'Todo el texto que ve el jugador vive en un solo lugar, en inglés y en español. Pega este bloque encima del encabezado PIXEL ART. ¡Después puedes cambiar cualquier palabra para que el juego suene como tú.',
      },
      edits: [
        {
          insertBefore: '// ===== PIXEL ART',
          code:
            '// ===== WORDS / PALABRAS: the text the player sees. Change any word! =====\n' +
            'const TEXT = {\n' +
            '  en: {\n' +
            "    wave: 'Wave', score: 'Score', level: 'Level',\n" +
            "    hint: 'Drag or use arrow keys / WASD to move. Your blaster fires by itself!',\n" +
            "    levelUp: 'LEVEL UP! Pick an upgrade',\n" +
            "    gameOver: 'GLITCHED!', again: 'Tap or press SPACE to play again',\n" +
            "    fire: 'Faster blaster', damage: 'Stronger shots', speed: 'Speedy boots', heal: 'Repair +2',\n" +
            "    newWave: 'Wave',\n" +
            '  },\n' +
            '  es: {\n' +
            "    wave: 'Oleada', score: 'Puntos', level: 'Nivel',\n" +
            "    hint: 'Arrastra o usa flechas / WASD para moverte. ¡Tu blaster dispara solo!',\n" +
            "    levelUp: '¡SUBISTE DE NIVEL! Elige una mejora',\n" +
            "    gameOver: '¡GLITCHEADO!', again: 'Toca o presiona ESPACIO para jugar otra vez',\n" +
            "    fire: 'Blaster más rápido', damage: 'Disparos más fuertes', speed: 'Botas veloces', heal: 'Reparar +2',\n" +
            "    newWave: 'Oleada',\n" +
            '  },\n' +
            '};\n' +
            'const words = TEXT[window.LANG] || TEXT.en;\n',
        },
      ],
    },
    {
      id: 'state',
      mode: 'type',
      title: { en: 'Keep score and track the wave', es: 'Lleva los puntos y la oleada' },
      text: {
        en: 'Three new variables: the score, which wave we are on, and whether the game is over. A true/false variable like gameIsOver is called a boolean.',
        es: 'Tres variables nuevas: los puntos, en qué oleada vamos y si el juego terminó. Una variable de verdadero/falso como gameIsOver se llama booleana.',
      },
      edits: [
        {
          insertAfter: 'this.invulnerableUntil = 0;',
          code: '    this.score = 0;\n    this.wave = 1;\n    this.gameIsOver = false;',
        },
      ],
    },
    {
      id: 'hud',
      mode: 'type',
      title: { en: 'Show the score, wave and health', es: 'Muestra los puntos, la oleada y la vida' },
      text: {
        en: 'Create three text objects at the top of the screen. They start empty; refreshHud() fills them in. Hearts are just a text character repeated as many times as you have health.',
        es: 'Crea tres objetos de texto en la parte de arriba de la pantalla. Empiezan vacíos; refreshHud() los llena. Los corazones son solo un carácter de texto repetido tantas veces como vida tengas.',
      },
      edits: [
        {
          insertAfter: 'this.pop.setDepth(6);',
          code:
            '\n    // On-screen text. / Texto en pantalla.\n' +
            "    const style = { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#ffffff' };\n" +
            "    this.healthText = this.add.text(14, 10, '', style).setDepth(20);\n" +
            "    this.scoreText = this.add.text(W - 14, 10, '', style).setOrigin(1, 0).setDepth(20);\n" +
            "    this.waveText = this.add.text(W / 2, 10, '', style).setOrigin(0.5, 0).setDepth(20);\n" +
            '    this.refreshHud();',
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // Update the text on screen. / Actualiza el texto en pantalla.\n' +
            '  refreshHud() {\n' +
            "    const hearts = '♥'.repeat(Math.max(0, this.stats.health));\n" +
            "    const empty = '♡'.repeat(Math.max(0, this.stats.maxHealth - this.stats.health));\n" +
            "    this.healthText.setText(hearts + empty).setColor('#ff7a9c');\n" +
            "    this.scoreText.setText(words.score + ': ' + this.score);\n" +
            "    this.waveText.setText(words.wave + ' ' + this.wave);\n" +
            '  }',
        },
      ],
      result: {
        en: 'Press Run. Hearts, the wave number and the score show up on screen.',
        es: 'Presiona Ejecutar. Los corazones, el número de oleada y los puntos aparecen en la pantalla.',
      },
    },
    {
      id: 'score',
      mode: 'type',
      title: { en: 'Score points, show damage', es: 'Gana puntos, muestra el daño' },
      text: {
        en: 'Every glitch you pop is worth 10 points. And whenever the hero gets hurt, we refresh the hearts.',
        es: 'Cada glitch que haces explotar vale 10 puntos. Y cada vez que el héroe recibe daño, actualizamos los corazones.',
      },
      edits: [
        {
          insertAfter: '      this.pop.explode(10, glitch.x, glitch.y);\n      glitch.destroy();',
          code: '      this.score += 10;\n      this.refreshHud();',
        },
        {
          replace: {
            from: 'if (this.stats.health <= 0) this.scene.restart();',
            to: 'this.refreshHud();\n    if (this.stats.health <= 0) this.endGame();',
          },
        },
        {
          replace: {
            from: 'if (this.time.now < this.invulnerableUntil) return;',
            to: 'if (this.gameIsOver || this.time.now < this.invulnerableUntil) return;',
          },
        },
      ],
    },
    {
      id: 'game-over',
      mode: 'paste',
      title: { en: 'A real game over', es: 'Un fin de juego de verdad' },
      text: {
        en: 'When health reaches 0 we call endGame(). It freezes the game, tints the hero red, shows your final score and waits for a tap or the SPACE key. Read through it: you know most of these pieces already!',
        es: 'Cuando la vida llega a 0 llamamos a endGame(). Congela el juego, pinta al héroe de rojo, muestra tu puntaje final y espera un toque o la tecla ESPACIO. Léelo con calma: ¡ya conoces casi todas estas piezas!',
      },
      edits: [
        {
          insertAfter: MARKER,
          code:
            '\n  // The game is over. / El juego terminó.\n' +
            '  endGame() {\n' +
            '    this.gameIsOver = true;\n' +
            '    this.physics.pause();\n' +
            '    this.hero.setTint(0xff5555);\n' +
            '\n' +
            '    const W = this.scale.width;\n' +
            '    const H = this.scale.height;\n' +
            '    this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.55).setDepth(100);\n' +
            '    this.add.text(W / 2, H / 2 - 40, words.gameOver,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '64px', fontStyle: 'bold', color: '#ffffff' })\n" +
            '      .setOrigin(0.5).setDepth(101);\n' +
            "    this.add.text(W / 2, H / 2 + 20, words.score + ': ' + this.score,\n" +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '28px', color: '#ffe680' })\n" +
            '      .setOrigin(0.5).setDepth(101);\n' +
            '    this.add.text(W / 2, H / 2 + 70, words.again,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#b8c4ff' })\n" +
            '      .setOrigin(0.5).setDepth(101);\n' +
            '\n' +
            "    // Wait a moment so a frantic tap doesn't restart by accident.\n" +
            '    this.time.delayedCall(700, () => {\n' +
            "      this.input.once('pointerdown', () => this.scene.restart());\n" +
            "      this.input.keyboard.once('keydown-SPACE', () => this.scene.restart());\n" +
            '    });\n' +
            '  }',
        },
        {
          insertAfter: 'update(time) {',
          code: '    if (this.gameIsOver) return;\n',
        },
        {
          insertAfter: 'spawnGlitch() {',
          code: '    if (this.gameIsOver) return;',
        },
      ],
      result: {
        en: 'Press Run and let the glitches win once. You get a GLITCHED! screen, and a tap starts over.',
        es: 'Presiona Ejecutar y deja que los glitches ganen una vez. Aparece la pantalla ¡GLITCHEADO! y un toque empieza de nuevo.',
      },
    },
    {
      id: 'waves',
      mode: 'type',
      title: { en: 'Waves that get harder', es: 'Oleadas cada vez más difíciles' },
      text: {
        en: 'A second timer ticks every 20 seconds and starts the next wave. Each wave makes glitches a little faster and a little tougher, and speeds up the spawner. This is called difficulty scaling: it is how games stay exciting.',
        es: 'Un segundo temporizador marca cada 20 segundos y empieza la siguiente oleada. Cada oleada hace los glitches un poco más rápidos y duros, y acelera el generador. Esto se llama escalar la dificultad: así los juegos se mantienen emocionantes.',
      },
      edits: [
        {
          insertAfter: '      callbackScope: this,\n    });',
          code:
            '\n    this.waveTimer = this.time.addEvent({\n' +
            '      delay: 20000,\n' +
            '      loop: true,\n' +
            '      callback: this.startNextWave,\n' +
            '      callbackScope: this,\n' +
            '    });',
        },
        {
          replace: {
            from: 'glitch.hp = SETTINGS.glitchHealth;',
            to:
              '// Glitches get tougher as waves go by. / Se ponen más duros con cada oleada.\n' +
              '    glitch.hp = SETTINGS.glitchHealth + Math.floor((this.wave - 1) / 3);',
          },
        },
        {
          replace: {
            from: 'glitch.speed = SETTINGS.glitchSpeed * Phaser.Math.FloatBetween(0.85, 1.15);',
            to: 'glitch.speed = SETTINGS.glitchSpeed * (1 + 0.08 * (this.wave - 1)) * Phaser.Math.FloatBetween(0.85, 1.15);',
          },
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // A new, harder wave begins. / Empieza una oleada nueva y más difícil.\n' +
            '  startNextWave() {\n' +
            '    if (this.gameIsOver) return;\n' +
            '    this.wave += 1;\n' +
            '    this.spawner.delay = Math.max(300, SETTINGS.spawnDelay * Math.pow(0.9, this.wave - 1));\n' +
            '    const banner = this.add.text(this.scale.width / 2, this.scale.height / 2 - 60,\n' +
            "      words.newWave + ' ' + this.wave,\n" +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '48px', fontStyle: 'bold', color: '#ffffff' })\n" +
            '      .setOrigin(0.5).setDepth(30);\n' +
            '    this.tweens.add({ targets: banner, alpha: 0, y: banner.y - 30, duration: 1400,\n' +
            '      onComplete: () => banner.destroy() });\n' +
            '    this.refreshHud();\n' +
            '  }',
        },
      ],
      result: {
        en: 'Press Run and survive for 20 seconds. A WAVE 2 banner appears, and the glitches get harder. How many waves can you survive?',
        es: 'Presiona Ejecutar y sobrevive 20 segundos. Aparece un cartel OLEADA 2 y los glitches se ponen más difíciles. ¿Cuántas oleadas puedes sobrevivir?',
      },
    },
  ],

  tweaks: {
    en: [
      'In SETTINGS, set heroHealth to 10, then to 1. Press Run. Watch the row of hearts at the top change. Which one makes a better game?',
      'Change spawnDelay to 500 and glitchSpeed to 110. Can you still reach Wave 2? Then find a pair of numbers that feels hard but fair.',
      'Open the Tweak tab and slide glitchHealth up and down. What happens to how long each glitch lasts?',
      'Find this.score += 10 in onBulletHitsGlitch and change 10 to 25. Press Run and pop a glitch. Did the score jump by the new amount?',
    ],
    es: [
      'En SETTINGS, cambia heroHealth a 10 y luego a 1. Presiona Ejecutar. Mira cómo cambia la fila de corazones de arriba. ¿Cuál hace un mejor juego?',
      'Cambia spawnDelay a 500 y glitchSpeed a 110. ¿Todavía puedes llegar a la Oleada 2? Luego busca un par de números que se sienta difícil pero justo.',
      'Abre la pestaña Ajustes y mueve el control de glitchHealth. ¿Qué pasa con cuánto dura cada glitch?',
      'Busca this.score += 10 en onBulletHitsGlitch y cambia el 10 por 25. Presiona Ejecutar y haz explotar un glitch. ¿Los puntos subieron la cantidad nueva?',
    ],
  },

  makeItYours: {
    en: [
      'Rewrite the TEXT block. Change gameOver and again to your own words. Make the game over screen funny, dramatic or sneaky. Try \'ROBOT NEEDS A NAP\'.',
      'Rename the score. Change score to \'Glitches zapped\' or \'Coins\', and wave to \'Round\'. The HUD uses these words, so it updates right away.',
      'Edit the text for the language you are playing in. TEXT has an en block and an es block. Switch the playground language to check the other one, and write both!',
      'Change the look of the game over screen: find 0xff5555 in endGame() for the hero\'s red tint, and the \'64px\' size of the big title. Pick a color and size you like.',
    ],
    es: [
      'Reescribe el bloque TEXT. Cambia gameOver y again por tus propias palabras. Haz la pantalla de fin de juego graciosa, dramática o misteriosa. Prueba con \'EL ROBOT NECESITA UNA SIESTA\'.',
      'Ponle otro nombre a los puntos. Cambia score a \'Glitches zapeados\' o \'Monedas\', y wave a \'Ronda\'. El HUD usa estas palabras, así que se actualiza al instante.',
      'Edita el texto del idioma en el que estás jugando. TEXT tiene un bloque en y un bloque es. Cambia el idioma del taller para revisar el otro, ¡y escribe los dos!',
      'Cambia el aspecto de la pantalla de fin de juego: busca 0xff5555 en endGame() para el tinte rojo del héroe y el tamaño \'64px\' del título grande. Elige un color y un tamaño que te gusten.',
    ],
  },

  stretch: {
    en: [
      'Make waves last 10 seconds instead of 20. (Hint: look at this.waveTimer in create() and the number next to delay.)',
      'Make each wave speed up the glitches more, or less. (Hint: in spawnGlitch(), find the 0.08 inside glitch.speed and try a new number.)',
      'Make the hearts a different color when you only have one life left. (Hint: refreshHud() ends with setColor(\'#ff7a9c\'). An if statement can pick a different color when this.stats.health is 1.)',
    ],
    es: [
      'Haz que las oleadas duren 10 segundos en lugar de 20. (Pista: mira this.waveTimer en create() y el número que está junto a delay.)',
      'Haz que cada oleada acelere más, o menos, a los glitches. (Pista: en spawnGlitch(), busca el 0.08 dentro de glitch.speed y prueba otro número.)',
      'Haz que los corazones cambien de color cuando solo te queda una vida. (Pista: refreshHud() termina con setColor(\'#ff7a9c\'). Un if puede elegir otro color cuando this.stats.health es 1.)',
    ],
  },

  debugTip: {
    en: 'The score or hearts never change? Check that you called this.refreshHud() after the thing that changes them. The HUD only updates when refreshHud() runs. And if the game says words is not defined, the TEXT block is missing or in the wrong place: it must sit above the PIXEL ART header. Stuck? Press "Catch up" to see the finished code for this week. Your own code is kept safe.',
    es: '¿Los puntos o los corazones nunca cambian? Revisa que llamaste a this.refreshHud() después de lo que los cambia. El HUD solo se actualiza cuando se ejecuta refreshHud(). Y si el juego dice que words is not defined, falta el bloque TEXT o está en el lugar equivocado: debe ir encima del encabezado PIXEL ART. ¿Atascado? Presiona "Ponerme al día" para ver el código terminado de esta semana. Tu propio código queda a salvo.',
  },

  sections: [
    {
      title: { en: 'Read pasted code like a detective', es: 'Lee el código pegado como un detective' },
      items: {
        en: [
          'Do not read top to bottom like a book. First scan for words you already know: this.add.text, this.time.delayedCall, this.physics.pause(), setOrigin. Every one you recognize is one less mystery.',
          'Read the first line and the comments. endGame() starts with this.gameIsOver = true. That one line is the "stop everything" switch the rest of the game checks.',
          'Look for patterns that repeat. The three this.add.text(...) calls in endGame() look almost the same. Find what is different in each: the words, the height, the size, the color.',
          'Pick one number and change it. Change 700 in delayedCall(700, ...) to 3000, press Run and lose. What did that number control?',
          'Say it out loud to your partner in plain words: "freeze the game, turn the hero red, put up three lines of text, then wait for a tap." If you can say it, you can read it.',
        ],
        es: [
          'No leas de arriba a abajo como un libro. Primero busca palabras que ya conoces: this.add.text, this.time.delayedCall, this.physics.pause(), setOrigin. Cada una que reconoces es un misterio menos.',
          'Lee la primera línea y los comentarios. endGame() empieza con this.gameIsOver = true. Esa línea es el interruptor de "detener todo" que revisa el resto del juego.',
          'Busca patrones que se repiten. Las tres llamadas a this.add.text(...) en endGame() se ven casi iguales. Encuentra qué cambia en cada una: las palabras, la altura, el tamaño, el color.',
          'Elige un número y cámbialo. Cambia el 700 de delayedCall(700, ...) por 3000, presiona Ejecutar y pierde. ¿Qué controlaba ese número?',
          'Díselo a tu pareja en palabras simples: "congela el juego, pinta al héroe de rojo, pon tres líneas de texto y espera un toque". Si lo puedes decir, lo puedes leer.',
        ],
      },
    },
  ],

  facilitator: {
    en: {
      before: [
        'Run the finished week-4 game yourself (use "Catch up" on a spare device) and lose once, so you know what GLITCHED! looks like and how long a wave feels.',
        'Anyone who is missing last week\'s code should pick Week 4 in the week picker. It starts them from the finished week-3 code. "Catch up" is for when they get stuck during the lesson: it loads the finished week-4 code and keeps their own version safe.',
        'This week has two long paste steps (words and game-over). Plan to read each one aloud together BEFORE pasting. The reading is the lesson.',
        'Decide pairs: one reads the code aloud while the other pastes and runs. Pairing is also the best plan for a tablet-only student, who can then follow along with the Tweak tab.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: play last week\'s game until the hero dies and the game snaps back. Ask: "what is missing?" (score, a real ending, harder waves).' },
        { min: '5–15', text: 'Words (paste) and state. Read the TEXT block together: find the en and es blocks, and what each line is for. Add the three new variables.' },
        { min: '15–30', text: 'HUD and score. Build the hearts, score and wave text. Run it. Predict before running: "which line makes the hearts?"' },
        { min: '30–40', text: 'Game over (paste) and waves. Use the detective method from the Read pasted code box. Lose once on purpose. Then add waves and survive to Wave 2.' },
        { min: '40–55', text: 'Make it yours: rewrite the words, rename the score, restyle the game over screen. Protect this time.' },
        { min: '55–60', text: 'Share: swap seats and try a partner\'s game over screen. Each pair shares one funny line and one number they tuned.' },
      ],
      talkingPoints: [
        'A boolean is a light switch: on (true) or off (false). gameIsOver is the switch the whole game checks before it does anything.',
        'The HUD does not update by itself. Think of refreshHud() as repainting a scoreboard. We repaint it whenever the numbers change.',
        'Difficulty scaling is how games stay fun: too easy is boring, too hard is frustrating. Waves slowly turn the dial up. Ask students where THEY would put the dial.',
        'Pasted code is not magic. It is made of pieces you already know. Reading code is a skill, and good programmers read far more than they write.',
      ],
      pitfalls: [
        'The TEXT block pasted in the wrong place. It must be above the PIXEL ART header or the game says words is not defined. Point to the header together.',
        'Students edit the es block while playing in English (or the reverse) and see no change. Only the block for the current language shows. Switch the language, or edit both. Also, hint, levelUp and the upgrade names are in TEXT already but do not show up until week 5.',
        'The wave number changes but the game does not feel harder. Waves make a small difference at first. Students need to survive 3 or 4 waves, or lower spawnDelay to see it. Hearts that feel stuck mean refreshHud() is not being called.',
        'Pasting the game-over block twice or into the wrong class, which causes "is not a function" or duplicate method errors. Use "Catch up" and compare.',
        'Spanish speakers and ELL students: the words block is a gift. They can write the game in their strongest language. Celebrate it. Code names stay in English.',
        'The tablet-only student: pairing plus the Tweak tab for spawnDelay, glitchSpeed and heroHealth lets them fully design the difficulty even if they cannot type much.',
      ],
      assess: [
        'Can the student point to where the score changes and say why refreshHud() is called right after?',
        'Can they explain, in their own words, what gameIsOver does and why so many functions check it?',
        'Can they find one thing they recognize in the pasted endGame() code (for example this.add.text or delayedCall)?',
        'Did they change at least one word in TEXT and one number on purpose?',
      ],
    },
    es: {
      before: [
        'Juega tú mismo el juego terminado de la semana 4 (usa "Ponerme al día" en un dispositivo de repuesto) y pierde una vez, para saber cómo se ve ¡GLITCHEADO! y cuánto dura una oleada.',
        'Quien no tenga el código de la semana pasada debe elegir la Semana 4 en el selector de semanas: empieza desde el código terminado de la semana 3. "Ponerme al día" es para cuando se atoran durante la clase: carga el código terminado de la semana 4 y guarda su versión a salvo.',
        'Esta semana tiene dos pasos largos de pegar (palabras y fin de juego). Planea leer cada uno en voz alta, todos juntos, ANTES de pegarlo. Leer es la lección.',
        'Decide las parejas: uno lee el código en voz alta mientras el otro pega y ejecuta. Trabajar en pareja también es el mejor plan para un estudiante que solo tiene tableta, que puede seguir con la pestaña Ajustes.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: juega el juego de la semana pasada hasta que el héroe muere y todo vuelve a empezar. Pregunta: "¿qué falta?" (puntos, un final de verdad, oleadas más difíciles).' },
        { min: '5–15', text: 'Palabras (pegar) y estado. Lean juntos el bloque TEXT: encuentren los bloques en y es, y para qué sirve cada línea. Agreguen las tres variables nuevas.' },
        { min: '15–30', text: 'HUD y puntos. Construyan los corazones, los puntos y el texto de la oleada. Ejecuten. Predice antes de ejecutar: "¿qué línea hace los corazones?"' },
        { min: '30–40', text: 'Fin de juego (pegar) y oleadas. Usa el método del detective de la caja Lee el código pegado. Pierde una vez a propósito. Luego agreguen las oleadas y lleguen a la Oleada 2.' },
        { min: '40–55', text: 'Hazlo tuyo: reescribe las palabras, cambia el nombre de los puntos, cambia el estilo de la pantalla de fin de juego. Protege este tiempo.' },
        { min: '55–60', text: 'Compartir: cambien de lugar y prueben la pantalla de fin de juego de un compañero. Cada pareja comparte una frase graciosa y un número que ajustó.' },
      ],
      talkingPoints: [
        'Un booleano es un interruptor de luz: encendido (true) o apagado (false). gameIsOver es el interruptor que todo el juego revisa antes de hacer algo.',
        'El HUD no se actualiza solo. Piensa en refreshHud() como volver a pintar un marcador. Lo repintamos cada vez que cambian los números.',
        'Escalar la dificultad es cómo los juegos se mantienen divertidos: muy fácil aburre, muy difícil frustra. Las oleadas suben poco a poco la perilla. Pregunta a los estudiantes dónde pondrían ELLOS la perilla.',
        'El código pegado no es magia. Está hecho de piezas que ya conoces. Leer código es una habilidad, y los buenos programadores leen mucho más de lo que escriben.',
      ],
      pitfalls: [
        'El bloque TEXT pegado en el lugar equivocado. Debe ir encima del encabezado PIXEL ART o el juego dice words is not defined. Señalen el encabezado juntos.',
        'Los estudiantes editan el bloque es mientras juegan en inglés (o al revés) y no ven cambios. Solo se muestra el bloque del idioma actual. Cambien el idioma, o editen los dos. Además, hint, levelUp y los nombres de las mejoras ya están en TEXT pero no se ven hasta la semana 5.',
        'El número de oleada cambia pero el juego no se siente más difícil. Al principio las oleadas cambian poco. Los estudiantes deben sobrevivir 3 o 4 oleadas, o bajar spawnDelay para notarlo. Si los corazones parecen atascados, no se está llamando a refreshHud().',
        'Pegar dos veces el bloque de fin de juego o en la clase equivocada causa errores como "is not a function" o métodos repetidos. Usa "Ponerme al día" y comparen.',
        'Hispanohablantes y estudiantes de inglés: el bloque de palabras es un regalo. Pueden escribir el juego en su idioma más fuerte. Celébralo. Los nombres del código siguen en inglés.',
        'El estudiante que solo tiene tableta: en pareja y con la pestaña Ajustes para spawnDelay, glitchSpeed y heroHealth puede diseñar toda la dificultad aunque escriba poco.',
      ],
      assess: [
        '¿Puede el estudiante señalar dónde cambian los puntos y decir por qué se llama a refreshHud() justo después?',
        '¿Puede explicar con sus palabras qué hace gameIsOver y por qué tantas funciones lo revisan?',
        '¿Puede encontrar algo que reconoce en el código pegado de endGame() (por ejemplo this.add.text o delayedCall)?',
        '¿Cambió al menos una palabra en TEXT y un número a propósito?',
      ],
    },
  },
};
