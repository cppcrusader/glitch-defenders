// Week 7 (optional DLC) — Boss battle / Batalla contra el jefe
// Steps are written. Prose sections follow the shape of week-1.mjs.
// The boss is a glitch with lots of hp, so auto-aim, bullets and pop all just work.

const MARKER = '// New methods go below this line.';

export default {
  n: 7,
  dlc: true,
  minutes: 60,
  title: { en: 'Boss battle', es: 'Batalla contra el jefe' },
  tagline: {
    en: 'A giant glitch with a health bar and a spray of deadly bolts.',
    es: 'Un glitch gigante con barra de vida y una lluvia de rayos mortales.',
  },

  steps: [
    {
      id: 'settings-text',
      mode: 'type',
      title: { en: 'Boss settings and words', es: 'Ajustes y palabras del jefe' },
      text: {
        en: 'Two new settings: a boss arrives every few waves, and has lots of health. Then add the warning words in both languages.',
        es: 'Dos ajustes nuevos: un jefe llega cada cierto número de oleadas y tiene mucha vida. Luego agrega las palabras de aviso en los dos idiomas.',
      },
      edits: [
        {
          insertAfter: 'killsPerLevel: 8,',
          code:
            '  bossEvery: 3,        // A boss arrives every this many waves | Un jefe llega cada tantas oleadas [2-10]\n' +
            '  bossHealth: 30,      // Boss health | Vida del jefe [10-100]',
        },
        {
          insertAfter: "newWave: 'Wave',",
          code: "    boss: 'BOSS INCOMING!',",
        },
        {
          insertAfter: "newWave: 'Oleada',",
          code: "    boss: '¡LLEGA EL JEFE!',",
        },
      ],
    },
    {
      id: 'boss-art',
      mode: 'type',
      title: { en: 'Draw the boss', es: 'Dibuja al jefe' },
      text: {
        en: 'The boss reuses the glitch pixel art, drawn 10 times bigger and in gold, plus a red bolt for its attacks. You can give it its own pixel art later!',
        es: 'El jefe reutiliza el arte del glitch, dibujado 10 veces más grande y en dorado, más un rayo rojo para sus ataques. ¡Después puedes darle su propio arte de píxeles!',
      },
      edits: [
        {
          insertAfter: "Kit.pixelTexture(scene, 'spark', ['aa', 'aa'], { a: '#ffffff' }, 3);",
          code:
            "  Kit.pixelTexture(scene, 'boss', GLITCH_ART,\n" +
            "    { a: '#ffcc33', k: '#10131f', w: '#ffffff' }, 10);\n" +
            "  Kit.pixelTexture(scene, 'bolt', BULLET_ART,\n" +
            "    { a: '#ff5555' }, 4);",
        },
      ],
    },
    {
      id: 'boss-setup',
      mode: 'type',
      title: { en: 'Get ready for a boss', es: 'Prepárate para un jefe' },
      text: {
        en: 'A new group for the boss\'s bolts, a variable to remember the boss (null means "no boss right now"), and a graphics object for the health bar. Bolts hurt the hero exactly like touching a glitch does, so we reuse the same method.',
        es: 'Un grupo nuevo para los rayos del jefe, una variable para recordar al jefe (null significa "ahora no hay jefe") y un objeto gráfico para la barra de vida. Los rayos lastiman al héroe igual que tocar un glitch, así que reutilizamos el mismo método.',
      },
      edits: [
        {
          insertAfter: 'this.killsToLevel = SETTINGS.killsPerLevel;\n    this.choosingUpgrade = false;',
          code:
            '    this.boss = null;\n' +
            '    this.bolts = this.physics.add.group();\n' +
            '    this.bossBar = this.add.graphics().setDepth(25);',
        },
        {
          insertAfter: 'this.physics.add.overlap(this.hero, this.glitches, this.onGlitchHitsHero, null, this);',
          code: '    this.physics.add.overlap(this.hero, this.bolts, this.onGlitchHitsHero, null, this);',
        },
      ],
    },
    {
      id: 'spawn-boss',
      mode: 'type',
      title: { en: 'Summon the boss', es: 'Invoca al jefe' },
      text: {
        en: 'The boss is just a glitch with a bigger picture, more health and a slower walk, so auto-aim and bullets already work on it. Every bossEvery waves, startNextWave() calls spawnBoss(). The % operator gives the remainder after dividing: wave % 3 === 0 is true on waves 3, 6, 9…',
        es: 'El jefe es solo un glitch con una imagen más grande, más vida y un paso más lento, así que el auto-apuntado y las balas ya funcionan con él. Cada bossEvery oleadas, startNextWave() llama a spawnBoss(). El operador % da el resto de una división: wave % 3 === 0 es verdadero en las oleadas 3, 6, 9…',
      },
      edits: [
        {
          insertAfter: 'this.wave += 1;',
          code: '    if (this.wave % SETTINGS.bossEvery === 0) this.spawnBoss();',
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // A boss arrives! / ¡Llega un jefe!\n' +
            '  spawnBoss() {\n' +
            '    const boss = this.glitches.create(this.scale.width / 2, -60, \'boss\');\n' +
            '    boss.body.setSize(70, 70);\n' +
            '    boss.setDepth(4);\n' +
            '    boss.isBoss = true;\n' +
            '    boss.maxHp = SETTINGS.bossHealth;\n' +
            '    boss.hp = SETTINGS.bossHealth;\n' +
            '    boss.speed = 40;\n' +
            '    this.boss = boss;\n' +
            '\n' +
            '    // Every 2.5 seconds the boss fires a ring of bolts.\n' +
            '    this.bossShots = this.time.addEvent({\n' +
            '      delay: 2500,\n' +
            '      loop: true,\n' +
            '      callback: this.fireBolts,\n' +
            '      callbackScope: this,\n' +
            '    });\n' +
            '\n' +
            '    const banner = this.add.text(this.scale.width / 2, this.scale.height / 2 - 60, words.boss,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '48px', fontStyle: 'bold', color: '#ffcc33' })\n" +
            '      .setOrigin(0.5).setDepth(30);\n' +
            '    this.tweens.add({ targets: banner, alpha: 0, y: banner.y - 30, duration: 1800,\n' +
            '      onComplete: () => banner.destroy() });\n' +
            '  }',
        },
      ],
      result: {
        en: 'Tip: set bossEvery to 2 in SETTINGS so you do not have to wait. Press Run and survive until wave 2: a golden boss lumbers in.',
        es: 'Consejo: pon bossEvery en 2 en SETTINGS para no tener que esperar. Presiona Ejecutar y sobrevive hasta la oleada 2: entra un jefe dorado.',
      },
    },
    {
      id: 'boss-bolts',
      mode: 'type',
      title: { en: 'Boss attack: a ring of bolts', es: 'Ataque del jefe: un anillo de rayos' },
      text: {
        en: 'A loop from 0 to 7 sends out 8 bolts, each at an angle 45 degrees (a quarter of π, written Math.PI / 4) apart from the last. Together they make a full ring. Dodge between them!',
        es: 'Un bucle de 0 a 7 lanza 8 rayos, cada uno con un ángulo 45 grados (un cuarto de π, escrito Math.PI / 4) más que el anterior. Juntos forman un anillo completo. ¡Esquívalos entre ellos!',
      },
      edits: [
        {
          insertAfter: MARKER,
          code:
            '\n  // The boss fires a ring of bolts. / El jefe dispara un anillo de rayos.\n' +
            '  fireBolts() {\n' +
            '    if (this.gameIsOver || this.choosingUpgrade || !this.boss) return;\n' +
            '    for (let i = 0; i < 8; i++) {\n' +
            '      const angle = i * (Math.PI / 4);\n' +
            "      const bolt = this.bolts.create(this.boss.x, this.boss.y, 'bolt');\n" +
            '      bolt.setDepth(3);\n' +
            '      bolt.setRotation(angle);\n' +
            '      bolt.body.setSize(12, 12);\n' +
            '      this.physics.velocityFromRotation(angle, 160, bolt.body.velocity);\n' +
            '      // Remove it after a few seconds so bolts do not pile up.\n' +
            '      this.time.delayedCall(4000, () => bolt.active && bolt.destroy());\n' +
            '    }\n' +
            "    playSound('wave');\n" +
            '  }',
        },
        {
          replace: {
            from: 'this.pop.explode(6, glitch.x, glitch.y);\n    glitch.destroy();',
            to: 'this.pop.explode(6, glitch.x, glitch.y);\n    if (!glitch.isBoss) glitch.destroy();',
          },
        },
      ],
    },
    {
      id: 'boss-bar',
      mode: 'type',
      title: { en: 'A health bar', es: 'Una barra de vida' },
      text: {
        en: 'Every frame we clear the bar and draw it again: a dark rectangle for the empty bar and a gold one that is as wide as the boss\'s remaining health. hp / maxHp is a number between 0 and 1.',
        es: 'En cada cuadro borramos la barra y la dibujamos de nuevo: un rectángulo oscuro para la barra vacía y uno dorado tan ancho como la vida que le queda al jefe. hp / maxHp es un número entre 0 y 1.',
      },
      edits: [
        {
          insertAfter: '      this.physics.moveToObject(glitch, this.hero, glitch.speed);\n    });',
          code: '\n    this.drawBossBar();',
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // Draw the boss health bar. / Dibuja la barra de vida del jefe.\n' +
            '  drawBossBar() {\n' +
            '    this.bossBar.clear();\n' +
            '    if (!this.boss) return;\n' +
            '    const width = 300;\n' +
            '    const x = (this.scale.width - width) / 2;\n' +
            '    this.bossBar.fillStyle(0x000000, 0.6);\n' +
            '    this.bossBar.fillRect(x - 3, 47, width + 6, 16);\n' +
            '    this.bossBar.fillStyle(0xffcc33, 1);\n' +
            '    this.bossBar.fillRect(x, 50, width * (this.boss.hp / this.boss.maxHp), 10);\n' +
            '  }',
        },
      ],
    },
    {
      id: 'boss-defeat',
      mode: 'type',
      title: { en: 'Beat the boss', es: 'Derrota al jefe' },
      text: {
        en: 'Three small changes to the kill code: the explosion is bigger for a boss, a boss is worth 200 points instead of 10, and when it dies we forget it and stop its bolt timer. The ? : form is a tiny if/else that picks one of two values.',
        es: 'Tres cambios pequeños en el código de derrotar: la explosión es mayor para un jefe, un jefe vale 200 puntos en vez de 10 y, cuando muere, lo olvidamos y detenemos su temporizador de rayos. La forma ? : es un pequeño if/else que elige uno de dos valores.',
      },
      edits: [
        {
          replace: {
            from: 'this.pop.explode(10, glitch.x, glitch.y);',
            to: 'this.pop.explode(glitch.isBoss ? 60 : 10, glitch.x, glitch.y);',
          },
        },
        {
          insertAfter: "playSound('pop');",
          code: '      if (glitch.isBoss) {\n        this.boss = null;\n        this.bossShots.remove();\n      }',
        },
        {
          replace: { from: 'this.score += 10;', to: 'this.score += glitch.isBoss ? 200 : 10;' },
        },
      ],
      result: {
        en: 'Press Run, reach the boss and win. A giant explosion, 200 points and the fight is over!',
        es: 'Presiona Ejecutar, llega hasta el jefe y gana. ¡Una explosión gigante, 200 puntos y se acabó la pelea!',
      },
    },
  ],
};
