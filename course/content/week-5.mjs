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
        en: 'Small details make a game feel finished. The level-up screen already plays a fanfare. Check that your game now has: screen shake when hit, a flash when a glitch is hit, a fading hint at the start, a banner for each wave, and sound everywhere. Playtest it for a full minute and notice what feels good.',
        es: 'Los pequeños detalles hacen que un juego se sienta terminado. La pantalla de subir de nivel ya reproduce una fanfarria. Comprueba que tu juego ahora tiene: sacudida de pantalla al recibir golpes, un destello cuando golpeas a un glitch, una pista que se desvanece al inicio, un cartel en cada oleada y sonido en todas partes. Pruébalo un minuto completo y fíjate qué se siente bien.',
      },
      edits: [],
    },
  ],
};
