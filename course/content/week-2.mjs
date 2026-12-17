// Week 2 — Blast it / ¡Dispara!
// Steps are written. Prose sections (hook, goals, vocab, tweaks, makeItYours,
// stretch, debugTip, facilitator) follow the shape of week-1.mjs.

const MARKER = '// New methods go below this line.';

export default {
  n: 2,
  dlc: false,
  minutes: 60,
  title: { en: 'Blast it', es: '¡Dispara!' },
  tagline: {
    en: 'Give your hero a blaster that aims itself.',
    es: 'Dale a tu héroe un blaster que apunta solo.',
  },

  steps: [
    {
      id: 'settings',
      mode: 'type',
      title: { en: 'New settings for the blaster', es: 'Nuevos ajustes para el blaster' },
      text: {
        en: 'Settings are numbers you can tune without touching the game logic. Add four new ones under heroSpeed. Check the Tweak tab: four new sliders appear!',
        es: 'Los ajustes son números que puedes afinar sin tocar la lógica del juego. Agrega cuatro nuevos debajo de heroSpeed. Mira la pestaña Ajustes: ¡aparecen cuatro controles nuevos!',
      },
      edits: [
        {
          insertAfter: 'heroSpeed: 200,',
          code:
            '  fireDelay: 450,      // Time between shots, lower is faster | Tiempo entre disparos, menos es más rápido [120-1000]\n' +
            '  bulletSpeed: 420,    // Bullet speed | Velocidad de la bala [200-800]\n' +
            '  bulletDamage: 1,     // Bullet damage | Daño de la bala [1-5]\n' +
            '  glitchHealth: 2,     // Glitch health | Vida de los glitches [1-6]',
        },
      ],
    },
    {
      id: 'stats',
      mode: 'type',
      title: { en: 'Add blaster stats', es: 'Agrega estadísticas del blaster' },
      text: {
        en: 'SETTINGS are the starting values. stats are the live values that can change during the game (in week 5, upgrades will change them). Copy the starting values into stats.',
        es: 'SETTINGS son los valores iniciales. stats son los valores en vivo que pueden cambiar durante el juego (en la semana 5, las mejoras los cambiarán). Copia los valores iniciales en stats.',
      },
      edits: [
        {
          insertAfter: 'speed: SETTINGS.heroSpeed,',
          code: '      fireDelay: SETTINGS.fireDelay,\n      damage: SETTINGS.bulletDamage,',
        },
      ],
    },
    {
      id: 'groups',
      mode: 'type',
      title: { en: 'Make groups', es: 'Crea grupos' },
      text: {
        en: 'A group holds many copies of the same kind of thing. We need one group for glitches and one for bullets. nextShot is a timer: the time when the blaster may fire again.',
        es: 'Un grupo guarda muchas copias del mismo tipo de cosa. Necesitamos un grupo para los glitches y otro para las balas. nextShot es un temporizador: la hora en que el blaster puede disparar otra vez.',
      },
      edits: [
        {
          insertAfter: 'this.controls = Kit.Controls.create(this);',
          code:
            '\n    // Groups hold lots of the same thing. / Los grupos guardan muchas cosas iguales.\n' +
            '    this.glitches = this.physics.add.group();\n' +
            '    this.bullets = this.physics.add.group();\n' +
            '    this.nextShot = 0;',
        },
      ],
    },
    {
      id: 'dummies',
      mode: 'type',
      title: { en: 'Place some training dummies', es: 'Coloca maniquíes de práctica' },
      text: {
        en: 'A for loop repeats code. This one runs 5 times and creates 5 glitches at random spots. Each glitch gets hp (hit points): how many hits it can take.',
        es: 'Un bucle for repite código. Este se ejecuta 5 veces y crea 5 glitches en lugares al azar. Cada glitch recibe hp (puntos de vida): cuántos golpes aguanta.',
      },
      edits: [
        {
          insertAfter: 'this.nextShot = 0;',
          code:
            '\n    // Training dummies to shoot at. / Maniquíes para practicar.\n' +
            '    for (let i = 0; i < 5; i++) {\n' +
            '      const x = Phaser.Math.Between(60, W - 60);\n' +
            '      const y = Phaser.Math.Between(60, H - 60);\n' +
            '      const glitch = this.glitches.create(x, y, \'glitch\');\n' +
            '      glitch.body.setSize(28, 28);\n' +
            '      glitch.setDepth(4);\n' +
            '      glitch.hp = SETTINGS.glitchHealth;\n' +
            '    }',
        },
      ],
      result: {
        en: 'Press Run. Five glitches are waiting for you. Press Run again: they land in new spots every time.',
        es: 'Presiona Ejecutar. Cinco glitches te esperan. Presiona Ejecutar otra vez: caen en lugares nuevos cada vez.',
      },
    },
    {
      id: 'find-nearest',
      mode: 'type',
      title: { en: 'Find the nearest glitch', es: 'Encuentra el glitch más cercano' },
      text: {
        en: 'To aim, the blaster needs a target. This method looks at every glitch, measures how far each one is from the hero, and remembers the closest. bestDistance starts at 380, so glitches farther away are ignored.',
        es: 'Para apuntar, el blaster necesita un objetivo. Este método mira cada glitch, mide qué tan lejos está del héroe y recuerda el más cercano. bestDistance empieza en 380, así que se ignoran los glitches más lejanos.',
      },
      edits: [
        {
          insertAfter: MARKER,
          code:
            '\n  // Find the closest glitch to the hero. / Encuentra el glitch más cercano al héroe.\n' +
            '  findNearestGlitch() {\n' +
            '    let best = null;\n' +
            '    let bestDistance = 380; // Only shoot things that are close enough.\n' +
            '    this.glitches.getChildren().forEach((glitch) => {\n' +
            '      const d = Phaser.Math.Distance.Between(this.hero.x, this.hero.y, glitch.x, glitch.y);\n' +
            '      if (d < bestDistance) {\n' +
            '        bestDistance = d;\n' +
            '        best = glitch;\n' +
            '      }\n' +
            '    });\n' +
            '    return best;\n' +
            '  }',
        },
      ],
    },
    {
      id: 'fire',
      mode: 'type',
      title: { en: 'Fire a bullet', es: 'Dispara una bala' },
      text: {
        en: 'First we work out the angle from the hero to the target. Then we create a bullet and give it a velocity that points along that angle. Same idea as moving the hero, but the direction is aimed.',
        es: 'Primero calculamos el ángulo desde el héroe hasta el objetivo. Luego creamos una bala y le damos una velocidad que apunta en ese ángulo. La misma idea que mover al héroe, pero con dirección apuntada.',
      },
      edits: [
        {
          insertAfter: MARKER,
          code:
            '\n  // Shoot a bullet toward a target. / Dispara una bala hacia un objetivo.\n' +
            '  fireAt(target) {\n' +
            '    const angle = Phaser.Math.Angle.Between(this.hero.x, this.hero.y, target.x, target.y);\n' +
            '    const bullet = this.bullets.create(this.hero.x, this.hero.y, \'bullet\');\n' +
            '    bullet.setDepth(3);\n' +
            '    bullet.setRotation(angle);\n' +
            '    bullet.body.setSize(12, 12);\n' +
            '    this.physics.velocityFromRotation(angle, SETTINGS.bulletSpeed, bullet.body.velocity);\n' +
            '  }',
        },
      ],
    },
    {
      id: 'auto-fire',
      mode: 'type',
      title: { en: 'Fire automatically', es: 'Dispara automáticamente' },
      text: {
        en: 'update() now needs the game clock, so we change update() to update(time). Each frame we ask: is it time to shoot? If there is a target, fire and set the next shot time. The second block deletes bullets that left the screen so the game stays fast.',
        es: 'update() ahora necesita el reloj del juego, así que cambiamos update() por update(time). En cada cuadro preguntamos: ¿es hora de disparar? Si hay un objetivo, dispara y fija la hora del siguiente disparo. El segundo bloque borra las balas que salieron de la pantalla para que el juego siga rápido.',
      },
      edits: [
        { replace: { from: 'update() {', to: 'update(time) {' } },
        {
          insertAfter: 'this.hero.setVelocity(move.x * this.stats.speed, move.y * this.stats.speed);',
          code:
            '\n    // Auto-fire at the nearest glitch. / Disparo automático al más cercano.\n' +
            '    if (time >= this.nextShot) {\n' +
            '      const target = this.findNearestGlitch();\n' +
            '      if (target) {\n' +
            '        this.fireAt(target);\n' +
            '        this.nextShot = time + this.stats.fireDelay;\n' +
            '      }\n' +
            '    }\n' +
            '\n' +
            '    // Clean up bullets that flew off screen. / Quitar balas fuera de pantalla.\n' +
            '    this.bullets.getChildren().forEach((bullet) => {\n' +
            '      if (bullet.x < -20 || bullet.x > this.scale.width + 20 ||\n' +
            '          bullet.y < -20 || bullet.y > this.scale.height + 20) {\n' +
            '        bullet.destroy();\n' +
            '      }\n' +
            '    });',
        },
      ],
      result: {
        en: 'Press Run. Bullets fly at the nearest glitch automatically! They pass right through, though. We fix that next.',
        es: 'Presiona Ejecutar. ¡Las balas vuelan solas hacia el glitch más cercano! Pero lo atraviesan. Lo arreglamos a continuación.',
      },
    },
    {
      id: 'hit',
      mode: 'type',
      title: { en: 'Make bullets hurt', es: 'Haz que las balas hagan daño' },
      text: {
        en: 'An overlap tells Phaser: when a bullet touches a glitch, call my method. The method removes the bullet, takes away hit points, flashes the glitch white, and when hp reaches 0 the glitch pops.',
        es: 'Un overlap le dice a Phaser: cuando una bala toque un glitch, llama a mi método. El método quita la bala, resta puntos de vida, hace brillar el glitch en blanco y, cuando hp llega a 0, el glitch explota.',
      },
      edits: [
        {
          insertAfter: "      glitch.hp = SETTINGS.glitchHealth;\n    }",
          code:
            '\n    // What happens when things touch. / Qué pasa cuando las cosas se tocan.\n' +
            '    this.physics.add.overlap(this.bullets, this.glitches, this.onBulletHitsGlitch, null, this);\n' +
            '\n' +
            '    // Pop effect. / Efecto de explosión.\n' +
            '    this.pop = this.add.particles(0, 0, \'spark\', {\n' +
            '      speed: { min: 50, max: 190 },\n' +
            '      lifespan: 450,\n' +
            '      scale: { start: 1.4, end: 0 },\n' +
            '      tint: color(SETTINGS.glitchColor),\n' +
            '      emitting: false,\n' +
            '    });\n' +
            '    this.pop.setDepth(6);',
        },
        {
          insertAfter: MARKER,
          code:
            '\n  // A bullet hit a glitch. / Una bala golpeó a un glitch.\n' +
            '  onBulletHitsGlitch(bullet, glitch) {\n' +
            '    if (!bullet.active || !glitch.active) return;\n' +
            '    bullet.destroy();\n' +
            '    glitch.hp -= this.stats.damage;\n' +
            '    glitch.setTintFill(0xffffff);\n' +
            '    this.time.delayedCall(60, () => glitch.active && glitch.clearTint());\n' +
            '\n' +
            '    if (glitch.hp <= 0) {\n' +
            '      this.pop.explode(10, glitch.x, glitch.y);\n' +
            '      glitch.destroy();\n' +
            '    }\n' +
            '  }',
        },
      ],
      result: {
        en: 'Press Run. Glitches flash when hit and POP into pixels when they run out of hp.',
        es: 'Presiona Ejecutar. Los glitches destellan cuando los golpean y EXPLOTAN en píxeles cuando se quedan sin hp.',
      },
    },
  ],
};
