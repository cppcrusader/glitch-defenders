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
};
