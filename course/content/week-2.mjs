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

  hook: {
    en: 'Last week your robot learned to run. Now it needs a way to fight back. Today you build a blaster that finds the nearest glitch, aims all by itself and fires. By the end of the hour you will be popping glitches into pixels, and every number that decides how hard that is will be yours to change.',
    es: 'La semana pasada tu robot aprendió a correr. Ahora necesita defenderse. Hoy construyes un blaster que encuentra al glitch más cercano, apunta solo y dispara. Al terminar la hora estarás haciendo explotar glitches en píxeles, y cada número que decide qué tan difícil es será tuyo para cambiarlo.',
  },

  goals: {
    en: [
      'Explain the difference between SETTINGS (starting values) and this.stats (values that change while you play).',
      'Use a group and a for loop to make many copies of the same thing.',
      'Describe how the blaster picks a target and fires at it.',
      'Tune the blaster with fireDelay, bulletSpeed, bulletDamage and glitchHealth.',
    ],
    es: [
      'Explicar la diferencia entre SETTINGS (valores iniciales) y this.stats (valores que cambian mientras juegas).',
      'Usar un grupo y un bucle for para hacer muchas copias de lo mismo.',
      'Describir cómo el blaster elige un objetivo y le dispara.',
      'Afinar el blaster con fireDelay, bulletSpeed, bulletDamage y glitchHealth.',
    ],
  },

  vocab: [
    { term: 'group', es: 'grupo', en_def: 'A container that holds many copies of the same kind of thing, like all the bullets.', es_def: 'Un contenedor que guarda muchas copias del mismo tipo de cosa, como todas las balas.' },
    { term: 'for loop', es: 'bucle for', en_def: 'Code that repeats a set number of times, like doing 5 push-ups.', es_def: 'Código que se repite un número de veces, como hacer 5 flexiones.' },
    { term: 'method', es: 'método', en_def: 'A named block of code you can call whenever you need it, like fireAt().', es_def: 'Un bloque de código con nombre que puedes llamar cuando lo necesites, como fireAt().' },
    { term: 'hit points (hp)', es: 'puntos de vida (hp)', en_def: 'How many hits something can take before it is defeated.', es_def: 'Cuántos golpes aguanta algo antes de ser derrotado.' },
    { term: 'overlap', es: 'overlap (superposición)', en_def: 'When two things touch. Phaser can run your code at that moment.', es_def: 'Cuando dos cosas se tocan. Phaser puede ejecutar tu código en ese momento.' },
  ],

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

  tweaks: {
    en: [
      'In SETTINGS, change fireDelay to 150, then to 1000. Press Run each time. Lower means a faster blaster. Which one feels like a machine gun?',
      'Open the Tweak tab and drag bulletSpeed. Then raise glitchHealth to 6 and bulletDamage to 3. How many hits does it take now?',
      'Change bulletColor to a color you love. Notice that the pop sparks use glitchColor, so change that one too.',
      'Try to find a mix of fireDelay, bulletDamage and glitchHealth where a glitch takes exactly 3 shots to pop. Do the math before you press Run.',
    ],
    es: [
      'En SETTINGS, cambia fireDelay a 150 y luego a 1000. Presiona Ejecutar cada vez. Menos es un blaster más rápido. ¿Cuál parece una ametralladora?',
      'Abre la pestaña Ajustes y mueve bulletSpeed. Luego sube glitchHealth a 6 y bulletDamage a 3. ¿Cuántos golpes hacen falta ahora?',
      'Cambia bulletColor a un color que te encante. Fíjate en que las chispas usan glitchColor, así que cambia también ese.',
      'Busca una combinación de fireDelay, bulletDamage y glitchHealth en la que un glitch necesite exactamente 3 disparos para explotar. Haz la cuenta antes de presionar Ejecutar.',
    ],
  },

  makeItYours: {
    en: [
      'Redesign your bullet. Find BULLET_ART. It is only 3 by 3 pixels, so every pixel counts! Bullets turn to face where they are flying, so a shape that points to the right, like an arrow, looks great.',
      'Give your hero a hat, a cape or a cool visor by editing letters in HERO_ART. Remember: a is the main color, k is dark, w is white and . is empty.',
      'Make glitches that look scary or silly in GLITCH_ART. Then pick a bulletColor that stands out against your bgColor.',
      'Tune the blaster so it feels the way you want: a slow heavy cannon or a fast little zapper. Give it a name and tell a neighbor what it does.',
    ],
    es: [
      'Rediseña tu bala. Busca BULLET_ART. ¡Solo mide 3 por 3 píxeles, así que cada píxel cuenta! Las balas giran hacia donde vuelan, así que una forma que apunte a la derecha, como una flecha, se ve genial.',
      'Ponle a tu héroe un sombrero, una capa o un visor genial cambiando letras en HERO_ART. Recuerda: a es el color principal, k es oscuro, w es blanco y . es vacío.',
      'Haz glitches que den miedo o risa en GLITCH_ART. Luego elige un bulletColor que se destaque sobre tu bgColor.',
      'Afina el blaster para que se sienta como quieres: un cañón lento y pesado o un rayito rápido. Ponle nombre y cuéntale a un compañero cómo funciona.',
    ],
  },

  stretch: {
    en: [
      'Give every glitch a different amount of health, so some are tough and some are weak. (Hint: in the for loop, glitch.hp = SETTINGS.glitchHealth always gives the same number. Phaser.Math.Between(1, SETTINGS.glitchHealth) picks a random one.)',
      'Make the blaster fire a quick double shot. (Hint: inside the if (target) block in update(), you could ask this.time.delayedCall(120, ...) to call this.fireAt(target) a moment later. Check target.active first, because the target may pop before the second shot.)',
      'Make the blaster see farther or nearer. (Hint: look at bestDistance in findNearestGlitch(). Try 150 and 700. What happens if you walk away from the glitches?)',
    ],
    es: [
      'Dale a cada glitch una cantidad distinta de vida, para que unos sean duros y otros débiles. (Pista: en el bucle for, glitch.hp = SETTINGS.glitchHealth siempre da el mismo número. Phaser.Math.Between(1, SETTINGS.glitchHealth) elige uno al azar.)',
      'Haz que el blaster dispare una ráfaga doble. (Pista: dentro del bloque if (target) de update(), podrías pedir a this.time.delayedCall(120, ...) que llame a this.fireAt(target) un momento después. Revisa target.active primero, porque el objetivo puede explotar antes del segundo disparo.)',
      'Haz que el blaster vea más lejos o más cerca. (Pista: mira bestDistance en findNearestGlitch(). Prueba 150 y 700. ¿Qué pasa si te alejas de los glitches?)',
    ],
  },

  debugTip: {
    en: 'Game runs but nothing shoots? Read the error bar first. If it says "findNearestGlitch is not a function" or "fireAt is not a function", the method went in the wrong place: it must be below the line that says "New methods go below this line", inside the class. Also check you changed update() to update(time). If there is no error and still no bullets, walk closer: the blaster only shoots glitches that are near.',
    es: '¿El juego corre pero nada dispara? Lee primero la barra de errores. Si dice "findNearestGlitch is not a function" o "fireAt is not a function", el método quedó en el lugar equivocado: debe ir debajo de la línea que dice "Los métodos nuevos van debajo de esta línea", dentro de la clase. Revisa también que cambiaste update() por update(time). Si no hay error y aun así no hay balas, acércate: el blaster solo dispara a glitches que estén cerca.',
  },

  facilitator: {
    en: {
      before: [
        'Open the playground on a student device and finish this week yourself once, or press Catch up to load the finished week 2 code and watch it run. Know what the finished game looks like.',
        'Check that students have their week 1 work. Anyone who does not (absent, new, a lost tab) can press Catch up, which loads the finished week 1 code and keeps their own code safe.',
        'Plan pairs again. This week has more typing and more places for a small slip, so a reader and a typist really help. A student on a tablet can be the reader, and also drives the Tweak tab.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: tell the story, then show the finished week 2 game on the projector. Ask: "how does it know where to aim?"' },
        { min: '5–10', text: 'Warm-up: everyone presses Run on their week 1 hero. Fix problems or use Catch up so the whole class starts from the same code.' },
        { min: '10–37', text: 'Build steps 1–8. Go step by step. Predict, type, Run. Stop for the Press Run checks after the dummies, auto-fire and hit steps.' },
        { min: '37–55', text: 'Make it yours: bullet and glitch art, blaster tuning, colors. Protect this time. Circulate and ask each student to explain one number they changed.' },
        { min: '55–60', text: 'Share: a few students show their blaster. Each pair says what they changed and one thing they want glitches to do next week.' },
      ],
      talkingPoints: [
        'SETTINGS are the recipe card. this.stats are the food on the plate that can change while you eat. Week 5 upgrades will change stats, not SETTINGS.',
        'A for loop is a robot that does the same job again and again. "Do this 5 times" saves us from copying and pasting five times.',
        'Aiming is just math the computer does for us. We ask Phaser for the angle from the hero to the target, then send the bullet that way, the same idea as velocity in week 1.',
        'The nextShot timer is like a cooldown in games they play: the blaster waits until the clock passes nextShot before it fires again.',
      ],
      pitfalls: [
        'Methods typed in the wrong place. findNearestGlitch(), fireAt() and onBulletHitsGlitch() all go below the "New methods" comment, inside the class, and not inside update() or create().',
        'Forgetting to change update() to update(time). The game will run but the blaster never fires, because time is not defined. The error bar names it.',
        'The training glitches do not move and only shoot if they are within about 380 pixels of the hero. If all five pop, nothing is left to shoot. Press Run to restart. This is normal, not a bug.',
        'Typing the overlap line before this.glitches and this.bullets exist. It must be after the for loop, as the step shows.',
        'A tablet without a keyboard: pair the student up, or let them use the Tweak tab and Catch up so they can still tune and test the blaster.',
        'Spanish speakers: code stays in English. Encourage them to read the Spanish comment next to each English one.',
      ],
      assess: [
        'Can the student explain why there is a SETTINGS value and a this.stats value for the same thing?',
        'Can they say what the for loop makes, and how many times it runs?',
        'Can they change fireDelay, bulletDamage or glitchHealth and predict what will happen before pressing Run?',
        'Did they change at least one piece of pixel art or one color on purpose?',
      ],
    },
    es: {
      before: [
        'Abre el taller en un dispositivo de los estudiantes y termina esta semana tú mismo una vez, o presiona Ponerme al día para cargar el código terminado de la semana 2 y míralo funcionar. Conoce cómo se ve el juego terminado.',
        'Verifica que los estudiantes tengan su trabajo de la semana 1. Quien no lo tenga (ausente, nuevo, pestaña perdida) puede presionar Ponerme al día, que carga el código terminado de la semana 1 y guarda a salvo su propio código.',
        'Planea las parejas otra vez. Esta semana hay más para escribir y más lugares donde fallar por poco, así que un lector y un escritor ayudan mucho. Un estudiante con tableta puede ser el lector y también manejar la pestaña Ajustes.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: cuenta la historia y muestra el juego terminado de la semana 2 en el proyector. Pregunta: "¿cómo sabe hacia dónde apuntar?"' },
        { min: '5–10', text: 'Calentamiento: todos presionan Ejecutar con su héroe de la semana 1. Resuelve problemas o usa Ponerme al día para que toda la clase empiece con el mismo código.' },
        { min: '10–37', text: 'Pasos 1–8. Avancen paso a paso. Predigan, escriban, ejecuten. Haz pausa en las comprobaciones de Presiona Ejecutar después de los maniquíes, el disparo automático y el daño.' },
        { min: '37–55', text: 'Hazlo tuyo: arte de la bala y del glitch, afinar el blaster, colores. Protege este tiempo. Recorre el salón y pide a cada estudiante que explique un número que cambió.' },
        { min: '55–60', text: 'Compartir: algunos estudiantes muestran su blaster. Cada pareja dice qué cambió y una cosa que quiere que hagan los glitches la próxima semana.' },
      ],
      talkingPoints: [
        'SETTINGS es la tarjeta de la receta. this.stats es la comida en el plato, que puede cambiar mientras comes. Las mejoras de la semana 5 cambiarán stats, no SETTINGS.',
        'Un bucle for es un robot que hace el mismo trabajo una y otra vez. "Haz esto 5 veces" nos ahorra copiar y pegar cinco veces.',
        'Apuntar es solo matemática que la computadora hace por nosotros. Le pedimos a Phaser el ángulo del héroe al objetivo y mandamos la bala en esa dirección, la misma idea que la velocidad de la semana 1.',
        'El temporizador nextShot es como el tiempo de recarga de los juegos que conocen: el blaster espera a que el reloj pase de nextShot antes de volver a disparar.',
      ],
      pitfalls: [
        'Métodos escritos en el lugar equivocado. findNearestGlitch(), fireAt() y onBulletHitsGlitch() van debajo del comentario "Los métodos nuevos", dentro de la clase, y no dentro de update() ni de create().',
        'Olvidar cambiar update() por update(time). El juego corre pero el blaster nunca dispara, porque time no está definido. La barra de errores lo dice.',
        'Los glitches de práctica no se mueven y solo reciben disparos si están a unos 380 píxeles del héroe. Si explotan los cinco, no queda nada que disparar. Presiona Ejecutar para reiniciar. Es normal, no es un error.',
        'Escribir la línea del overlap antes de que existan this.glitches y this.bullets. Debe ir después del bucle for, como muestra el paso.',
        'Una tableta sin teclado: pon al estudiante en pareja, o deja que use la pestaña Ajustes y Ponerme al día para que igual pueda afinar y probar el blaster.',
        'Hispanohablantes: el código queda en inglés. Anímalos a leer el comentario en español junto a cada uno en inglés.',
      ],
      assess: [
        '¿Puede el estudiante explicar por qué hay un valor en SETTINGS y otro en this.stats para lo mismo?',
        '¿Puede decir qué crea el bucle for y cuántas veces se ejecuta?',
        '¿Puede cambiar fireDelay, bulletDamage o glitchHealth y predecir qué pasará antes de presionar Ejecutar?',
        '¿Cambió al menos una parte del arte de píxeles o un color a propósito?',
      ],
    },
  },
};
