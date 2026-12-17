// Week 3 — The swarm / El enjambre
// Steps are written. Prose sections follow the shape of week-1.mjs.

const MARKER = '// New methods go below this line.';

const DUMMIES =
  '// Training dummies to shoot at. / Maniquíes para practicar.\n' +
  '    for (let i = 0; i < 5; i++) {\n' +
  '      const x = Phaser.Math.Between(60, W - 60);\n' +
  '      const y = Phaser.Math.Between(60, H - 60);\n' +
  "      const glitch = this.glitches.create(x, y, 'glitch');\n" +
  '      glitch.body.setSize(28, 28);\n' +
  '      glitch.setDepth(4);\n' +
  '      glitch.hp = SETTINGS.glitchHealth;\n' +
  '    }';

export default {
  n: 3,
  dlc: false,
  minutes: 60,
  title: { en: 'The swarm', es: 'El enjambre' },
  tagline: {
    en: 'Glitches pour in from every side and chase your hero.',
    es: 'Los glitches llegan por todos lados y persiguen a tu héroe.',
  },

  steps: [
    {
      id: 'settings',
      mode: 'type',
      title: { en: 'More settings', es: 'Más ajustes' },
      text: {
        en: 'Three more numbers to tune: how many hit points your hero has, how fast glitches move, and how often a new one appears. Put each one under the line shown.',
        es: 'Tres números más para afinar: cuántos puntos de vida tiene tu héroe, qué tan rápido se mueven los glitches y cada cuánto aparece uno nuevo. Pon cada uno debajo de la línea indicada.',
      },
      edits: [
        {
          insertAfter: 'heroSpeed: 200,',
          code: '  heroHealth: 5,       // Hero health | Vida del héroe [1-10]',
        },
        {
          insertAfter: 'glitchHealth: 2,',
          code:
            '  glitchSpeed: 70,     // Glitch speed | Velocidad de los glitches [20-160]\n' +
            '  spawnDelay: 1100,    // Time between glitches | Tiempo entre glitches [300-3000]',
        },
      ],
    },
    {
      id: 'health',
      mode: 'type',
      title: { en: 'Give the hero health and a hitbox', es: 'Dale vida y una caja de impacto al héroe' },
      text: {
        en: 'Add health to stats. Then shrink the hero\'s hitbox (the invisible box that decides what counts as a touch) so near-misses feel fair.',
        es: 'Agrega vida a stats. Luego achica la caja de impacto del héroe (la caja invisible que decide qué cuenta como un toque) para que los casi-golpes se sientan justos.',
      },
      edits: [
        {
          insertAfter: 'damage: SETTINGS.bulletDamage,',
          code: '      health: SETTINGS.heroHealth,\n      maxHealth: SETTINGS.heroHealth,',
        },
        {
          insertAfter: 'this.hero.setCollideWorldBounds(true);',
          code: '    this.hero.body.setSize(26, 30);',
        },
      ],
    },
    {
      id: 'spawner',
      mode: 'type',
      title: { en: 'Replace the dummies with a spawner', es: 'Cambia los maniquíes por un generador' },
      text: {
        en: 'Training is over. Select the whole training dummies block (the comment, the for loop and its closing brace) and replace it with a timer. A timer event calls spawnGlitch() again and again, every spawnDelay milliseconds. We write spawnGlitch() in the next step.',
        es: 'El entrenamiento terminó. Selecciona todo el bloque de los maniquíes (el comentario, el bucle for y su llave de cierre) y cámbialo por un temporizador. Un evento de temporizador llama a spawnGlitch() una y otra vez, cada spawnDelay milisegundos. Escribimos spawnGlitch() en el siguiente paso.',
      },
      edits: [
        {
          replace: {
            from: DUMMIES,
            to:
              '// Every so often, a new glitch appears. / De vez en cuando aparece un glitch nuevo.\n' +
              '    this.spawner = this.time.addEvent({\n' +
              '      delay: SETTINGS.spawnDelay,\n' +
              '      loop: true,\n' +
              '      callback: this.spawnGlitch,\n' +
              '      callbackScope: this,\n' +
              '    });',
          },
        },
      ],
    },
    {
      id: 'spawn-glitch',
      mode: 'type',
      title: { en: 'Write spawnGlitch()', es: 'Escribe spawnGlitch()' },
      text: {
        en: 'Pick a random edge (0 top, 1 right, 2 bottom, 3 left), choose a spot just outside the screen on that edge, and create a glitch there. Each glitch gets a speed with a little randomness so the swarm does not move in lockstep.',
        es: 'Elige un borde al azar (0 arriba, 1 derecha, 2 abajo, 3 izquierda), escoge un punto justo fuera de la pantalla en ese borde y crea un glitch allí. Cada glitch recibe una velocidad con un poco de azar para que el enjambre no se mueva todo igual.',
      },
      edits: [
        {
          insertAfter: MARKER,
          code:
            '\n  // A new glitch appears at the edge of the screen. / Un glitch nuevo aparece en el borde.\n' +
            '  spawnGlitch() {\n' +
            '    const W = this.scale.width;\n' +
            '    const H = this.scale.height;\n' +
            '    const side = Phaser.Math.Between(0, 3);\n' +
            '    let x;\n' +
            '    let y;\n' +
            '    if (side === 0) { x = Phaser.Math.Between(0, W); y = -24; }\n' +
            '    else if (side === 1) { x = W + 24; y = Phaser.Math.Between(0, H); }\n' +
            '    else if (side === 2) { x = Phaser.Math.Between(0, W); y = H + 24; }\n' +
            '    else { x = -24; y = Phaser.Math.Between(0, H); }\n' +
            '\n' +
            "    const glitch = this.glitches.create(x, y, 'glitch');\n" +
            '    glitch.body.setSize(28, 28);\n' +
            '    glitch.setDepth(4);\n' +
            '    glitch.hp = SETTINGS.glitchHealth;\n' +
            '    glitch.speed = SETTINGS.glitchSpeed * Phaser.Math.FloatBetween(0.85, 1.15);\n' +
            '  }',
        },
      ],
    },
    {
      id: 'chase',
      mode: 'type',
      title: { en: 'Make glitches chase', es: 'Haz que los glitches persigan' },
      text: {
        en: 'In update(), loop over every glitch and tell it to move toward the hero at its own speed. Because update() runs 60 times a second, the glitches keep turning to follow you.',
        es: 'En update(), recorre cada glitch y dile que se mueva hacia el héroe a su propia velocidad. Como update() se ejecuta 60 veces por segundo, los glitches siguen girando para seguirte.',
      },
      edits: [
        {
          insertAfter: 'this.hero.setVelocity(move.x * this.stats.speed, move.y * this.stats.speed);',
          code:
            '\n    // Glitches chase the hero. / Los glitches persiguen al héroe.\n' +
            '    this.glitches.getChildren().forEach((glitch) => {\n' +
            '      this.physics.moveToObject(glitch, this.hero, glitch.speed);\n' +
            '    });',
        },
      ],
      result: {
        en: 'Press Run. Glitches appear at the edges and swarm toward you, and your blaster pops them. They cannot hurt you yet.',
        es: 'Presiona Ejecutar. Los glitches aparecen en los bordes y se lanzan hacia ti, y tu blaster los hace explotar. Todavía no pueden lastimarte.',
      },
    },
    {
      id: 'hurt',
      mode: 'type',
      title: { en: 'Let glitches hurt the hero', es: 'Deja que los glitches lastimen al héroe' },
      text: {
        en: 'Add a second overlap for hero vs glitch, and a timer variable invulnerableUntil that gives the hero one second of safety after a hit. The method takes one health, shakes the screen, pops the glitch and makes the hero blink. For now, when health hits 0 we just restart the scene.',
        es: 'Agrega un segundo overlap de héroe contra glitch y una variable invulnerableUntil que da al héroe un segundo de seguridad después de un golpe. El método quita un punto de vida, sacude la pantalla, hace explotar al glitch y hace parpadear al héroe. Por ahora, cuando la vida llega a 0 solo reiniciamos la escena.',
      },
      edits: [
        {
          insertAfter: 'this.nextShot = 0;',
          code: '    this.invulnerableUntil = 0;',
        },
        {
          insertAfter: 'this.physics.add.overlap(this.bullets, this.glitches, this.onBulletHitsGlitch, null, this);',
          code: '    this.physics.add.overlap(this.hero, this.glitches, this.onGlitchHitsHero, null, this);',
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // A glitch touched the hero. / Un glitch tocó al héroe.\n' +
            '  onGlitchHitsHero(hero, glitch) {\n' +
            '    if (this.time.now < this.invulnerableUntil) return;\n' +
            '    this.invulnerableUntil = this.time.now + 1000;\n' +
            '    this.stats.health -= 1;\n' +
            '    this.cameras.main.shake(140, 0.006);\n' +
            '    this.pop.explode(6, glitch.x, glitch.y);\n' +
            '    glitch.destroy();\n' +
            '    this.tweens.add({ targets: this.hero, alpha: 0.25, duration: 80, yoyo: true, repeat: 5,\n' +
            '      onComplete: () => this.hero.setAlpha(1) });\n' +
            '    if (this.stats.health <= 0) this.scene.restart();\n' +
            '  }',
        },
      ],
      result: {
        en: 'Press Run. Now it is a real fight: let five glitches touch you and the game restarts. Next week you will add a health display, waves and a proper game over.',
        es: 'Presiona Ejecutar. Ahora sí es una pelea real: deja que cinco glitches te toquen y el juego se reinicia. La próxima semana agregarás un indicador de vida, oleadas y un fin de juego de verdad.',
      },
    },
  ],
};
