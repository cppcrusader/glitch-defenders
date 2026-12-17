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

  hook: {
    en: 'Training day is over. The glitches have stopped standing still and they are coming for your robot from every side of the screen. Today you build the swarm: glitches that appear out of nowhere, chase you down, and hurt when they touch you. By the end of the hour you will have a real fight on your hands, and you decide how hard it is.',
    es: 'El día de práctica terminó. Los glitches ya no se quedan quietos y vienen por tu robot desde todos los lados de la pantalla. Hoy construyes el enjambre: glitches que aparecen de la nada, te persiguen y hacen daño al tocarte. Al terminar la hora tendrás una pelea de verdad, y tú decides qué tan difícil es.',
  },

  goals: {
    en: [
      'Use a timer event to make something happen again and again.',
      'Write spawnGlitch() so glitches appear at a random edge of the screen.',
      'Make glitches chase the hero by updating them inside update().',
      'Balance the game with heroHealth, glitchSpeed and spawnDelay so it is hard but fair.',
    ],
    es: [
      'Usar un evento de temporizador para que algo ocurra una y otra vez.',
      'Escribir spawnGlitch() para que los glitches aparezcan en un borde al azar de la pantalla.',
      'Hacer que los glitches persigan al héroe actualizándolos dentro de update().',
      'Equilibrar el juego con heroHealth, glitchSpeed y spawnDelay para que sea difícil pero justo.',
    ],
  },

  vocab: [
    { term: 'spawn', es: 'aparecer (spawn)', en_def: 'To create a new thing in the game, like a glitch showing up at the edge.', es_def: 'Crear algo nuevo en el juego, como un glitch que aparece en el borde.' },
    { term: 'timer event', es: 'evento de temporizador', en_def: 'A clock that runs your code again and again after a set time, like an alarm that keeps ringing.', es_def: 'Un reloj que ejecuta tu código una y otra vez después de un tiempo, como una alarma que sigue sonando.' },
    { term: 'hitbox', es: 'caja de impacto', en_def: 'The invisible box that decides when two things count as touching.', es_def: 'La caja invisible que decide cuándo dos cosas cuentan como que se tocan.' },
    { term: 'invulnerable', es: 'invulnerable', en_def: 'Safe for a short time: nothing can hurt you. Games use it to give you a break after a hit.', es_def: 'A salvo por un rato: nada puede hacerte daño. Los juegos lo usan para darte un respiro después de un golpe.' },
    { term: 'random', es: 'al azar', en_def: 'Chosen by chance, so it can be different every time you run the game.', es_def: 'Elegido por casualidad, así que puede ser distinto cada vez que ejecutas el juego.' },
  ],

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
        en: 'Training is over. Select the whole training dummies block (the comment, the for loop and its closing brace) and replace it with a timer. A timer event calls spawnGlitch() again and again, every spawnDelay milliseconds. We write spawnGlitch() in the next step, so do not press Run until you finish it.',
        es: 'El entrenamiento terminó. Selecciona todo el bloque de los maniquíes (el comentario, el bucle for y su llave de cierre) y cámbialo por un temporizador. Un evento de temporizador llama a spawnGlitch() una y otra vez, cada spawnDelay milisegundos. Escribimos spawnGlitch() en el siguiente paso, así que no presiones Ejecutar hasta terminarlo.',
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

  tweaks: {
    en: [
      'In SETTINGS, set glitchSpeed to 20, then 160. Press Run each time. At what speed can you still outrun them?',
      'Open the Tweak tab and drag spawnDelay. A small number means a new glitch more often. Find the number where you can barely keep up.',
      'Change heroHealth to 1, then to 10. Which one makes you play more carefully?',
      'Team up the swarm and your blaster: raise glitchSpeed and lower fireDelay together. Can you make a hard game that is still fair?',
    ],
    es: [
      'En SETTINGS, pon glitchSpeed en 20 y luego en 160. Presiona Ejecutar cada vez. ¿A qué velocidad todavía puedes escapar?',
      'Abre la pestaña Ajustes y mueve spawnDelay. Un número pequeño significa un glitch nuevo más seguido. Encuentra el número en el que apenas puedes con todo.',
      'Cambia heroHealth a 1 y luego a 10. ¿Cuál te hace jugar con más cuidado?',
      'Junta el enjambre y tu blaster: sube glitchSpeed y baja fireDelay a la vez. ¿Puedes lograr un juego difícil pero justo?',
    ],
  },

  makeItYours: {
    en: [
      'Make your swarm tell a story. Pick a glitchColor and edit GLITCH_ART so the enemies look like bugs, ghosts, slimes or anything you want to fight.',
      'Find this.cameras.main.shake(140, 0.006) inside onGlitchHitsHero(). The first number is how long the shake lasts, in milliseconds. The second is how strong. Try 400 and 0.02. Which feels best?',
      'Create three difficulty levels called Easy, Normal and Hard. Write down the heroHealth, glitchSpeed and spawnDelay for each. Test them all, then leave your favorite in SETTINGS.',
      'Swap seats with a neighbor and play their game for one minute. Tell them one thing that felt great and one number you would change.',
    ],
    es: [
      'Haz que tu enjambre cuente una historia. Elige un glitchColor y edita GLITCH_ART para que los enemigos parezcan bichos, fantasmas, slimes o lo que quieras combatir.',
      'Busca this.cameras.main.shake(140, 0.006) dentro de onGlitchHitsHero(). El primer número es cuánto dura la sacudida, en milisegundos. El segundo es qué tan fuerte. Prueba 400 y 0.02. ¿Cuál se siente mejor?',
      'Crea tres niveles de dificultad llamados Fácil, Normal y Difícil. Anota heroHealth, glitchSpeed y spawnDelay de cada uno. Pruébalos todos y deja tu favorito en SETTINGS.',
      'Cambia de lugar con un compañero y juega su juego un minuto. Dile una cosa que se sintió genial y un número que cambiarías.',
    ],
  },

  stretch: {
    en: [
      'See the hitboxes. Near the bottom of the file, find arcade: { debug: false } and change it to true. Run the game. Why are the boxes smaller than the pictures? (Hint: look at body.setSize(26, 30) for the hero and body.setSize(28, 28) for glitches.)',
      'Make the game get harder over time. (Hint: this.spawner is the timer event. Its delay can be changed while the game runs. In update(time), you could lower this.spawner.delay a little, but never below 300.)',
      'Make the safety time a setting. Right now the 1000 in onGlitchHitsHero() is hidden inside the code. Add a new SETTINGS line, such as heroSafeTime: 1000, and use it in that method in place of 1000.',
    ],
    es: [
      'Mira las cajas de impacto. Cerca del final del archivo, busca arcade: { debug: false } y cámbialo a true. Ejecuta el juego. ¿Por qué las cajas son más pequeñas que las imágenes? (Pista: mira body.setSize(26, 30) para el héroe y body.setSize(28, 28) para los glitches.)',
      'Haz que el juego se ponga más difícil con el tiempo. (Pista: this.spawner es el evento de temporizador. Su delay se puede cambiar mientras corre el juego. En update(time), podrías bajar un poco this.spawner.delay, pero nunca por debajo de 300.)',
      'Convierte el tiempo de seguridad en un ajuste. Ahora el 1000 de onGlitchHitsHero() está escondido dentro del código. Agrega una línea nueva en SETTINGS, como heroSafeTime: 1000, y úsala en ese método en lugar de 1000.',
    ],
  },

  debugTip: {
    en: 'Error right after Run in the middle of this week? Steps 3 and 4 go together: the timer calls spawnGlitch(), so if you have not written it yet, the game cannot find it. Finish both steps before you press Run. If glitches appear but never chase you, check that the chase loop is inside update() and not create(). If nothing hurts you, check the second overlap line.',
    es: '¿Un error justo al presionar Ejecutar a mitad de esta semana? Los pasos 3 y 4 van juntos: el temporizador llama a spawnGlitch(), así que si todavía no la escribiste, el juego no la encuentra. Termina los dos pasos antes de presionar Ejecutar. Si los glitches aparecen pero nunca te persiguen, revisa que el bucle de persecución esté dentro de update() y no de create(). Si nada te hace daño, revisa la segunda línea del overlap.',
  },

  facilitator: {
    en: {
      before: [
        'Press Catch up on a student device to load the finished week 3 code. Play for a minute so you know what a fair fight feels like.',
        'Check that week 2 works for everyone: the blaster should fire at glitches and pop them. Anyone behind can press Catch up, which loads the finished week 2 code and keeps their own code safe.',
        'Plan a playtest swap for the last 10 minutes. Students on tablets can play and give feedback, and they can tune numbers with the Tweak tab.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: tell the story, then play the finished swarm game on the projector. Ask: "what makes this feel too easy or too hard?"' },
        { min: '5–10', text: 'Warm-up: everyone presses Run on their week 2 game. Fix problems or use Catch up so the whole class starts from the same code.' },
        { min: '10–35', text: 'Build steps 1–6. Do steps 3 and 4 together before pressing Run. Predict what will happen, type, Run. Stop for the checks after the chase step and the hurt step.' },
        { min: '35–50', text: 'Make it yours: art, colors, screen shake, and difficulty levels. Protect this time. Ask students to explain which number they changed and why.' },
        { min: '50–60', text: 'Playtest and share: swap seats for a one-minute playtest. Then a few volunteers share their favorite difficulty and one thing they want to add next week.' },
      ],
      talkingPoints: [
        'A timer event is an alarm that keeps ringing. Each ring calls spawnGlitch(), so one new glitch shows up, again and again.',
        '"Random" does not mean "anything goes". We pick a random edge, but we decided that glitches must start just outside the screen. Games mix chance and rules.',
        'Game designers balance difficulty. Too easy is boring and too hard is frustrating. The settings numbers are the dials for that.',
        'The hero is safe for one second after a hit. This is a design choice that makes games feel fair. Ask students what other games do the same.',
      ],
      pitfalls: [
        'Running between steps 3 and 4. The timer points at spawnGlitch(), which does not exist yet, so the game errors. Do both steps first.',
        'Replacing only part of the dummies block. Select the comment, the whole for loop and its closing brace. A leftover brace or bracket causes an error, and the line number will point near it.',
        'Putting the chase loop in create() instead of update(). Glitches would aim once and then drift, instead of turning to follow the hero.',
        'The hero and glitch collide in a way that feels off. The hitbox is smaller than the picture on purpose. Show the debug view from the stretch box to explain it.',
        'There is no health display yet. Students cannot see their hearts, so a game restart feels sudden. Say this out loud: next week fixes it.',
        'A tablet without a keyboard: drag on the screen to move. If dragging is hard, pair up, or use the Tweak tab to make glitches slower so the game is easier to play.',
      ],
      assess: [
        'Can the student point to the code that makes glitches appear, and the code that makes them chase?',
        'Can they explain what spawnDelay does, and what happens when it gets smaller?',
        'Can they say why the hero gets a short time of safety after being hit?',
        'Did they tune at least two numbers on purpose and describe how the game feels now?',
      ],
    },
    es: {
      before: [
        'Presiona Ponerme al día en un dispositivo de los estudiantes para cargar el código terminado de la semana 3. Juega un minuto para saber cómo se siente una pelea justa.',
        'Verifica que la semana 2 funcione para todos: el blaster debe disparar a los glitches y hacerlos explotar. Quien vaya atrasado puede presionar Ponerme al día, que carga el código terminado de la semana 2 y guarda a salvo su propio código.',
        'Planea un intercambio para probar el juego en los últimos 10 minutos. Los estudiantes con tableta pueden jugar y dar opiniones, y pueden afinar números con la pestaña Ajustes.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: cuenta la historia y juega el juego terminado del enjambre en el proyector. Pregunta: "¿qué lo hace muy fácil o muy difícil?"' },
        { min: '5–10', text: 'Calentamiento: todos presionan Ejecutar con su juego de la semana 2. Resuelve problemas o usa Ponerme al día para que toda la clase empiece con el mismo código.' },
        { min: '10–35', text: 'Pasos 1–6. Hagan los pasos 3 y 4 juntos antes de presionar Ejecutar. Predigan, escriban, ejecuten. Haz pausa en las comprobaciones después del paso de persecución y del de daño.' },
        { min: '35–50', text: 'Hazlo tuyo: arte, colores, sacudida de pantalla y niveles de dificultad. Protege este tiempo. Pide a los estudiantes que expliquen qué número cambiaron y por qué.' },
        { min: '50–60', text: 'Probar y compartir: cambien de lugar para probar el juego del compañero un minuto. Luego algunos voluntarios comparten su dificultad favorita y algo que quieren agregar la próxima semana.' },
      ],
      talkingPoints: [
        'Un evento de temporizador es una alarma que sigue sonando. Cada vez que suena llama a spawnGlitch(), y aparece un glitch nuevo, una y otra vez.',
        '"Al azar" no significa "todo vale". Elegimos un borde al azar, pero decidimos que los glitches deben empezar justo fuera de la pantalla. Los juegos mezclan azar y reglas.',
        'Los diseñadores de juegos equilibran la dificultad. Muy fácil aburre y muy difícil frustra. Los números de los ajustes son las perillas para eso.',
        'El héroe está a salvo un segundo después de un golpe. Es una decisión de diseño que hace que el juego se sienta justo. Pregunta a los estudiantes qué otros juegos hacen lo mismo.',
      ],
      pitfalls: [
        'Ejecutar entre los pasos 3 y 4. El temporizador apunta a spawnGlitch(), que todavía no existe, y el juego da error. Hagan primero los dos pasos.',
        'Reemplazar solo una parte del bloque de los maniquíes. Selecciona el comentario, todo el bucle for y su llave de cierre. Una llave o paréntesis sobrante causa un error, y el número de línea apuntará cerca.',
        'Poner el bucle de persecución en create() en lugar de update(). Los glitches apuntarían una sola vez y luego irían a la deriva, en vez de girar para seguir al héroe.',
        'El héroe y el glitch chocan de una forma que parece rara. La caja de impacto es más pequeña que la imagen a propósito. Muestra la vista de depuración del cuadro de retos extra para explicarlo.',
        'Todavía no hay indicador de vida. Los estudiantes no ven sus corazones, así que el reinicio se siente repentino. Dilo en voz alta: la próxima semana lo arreglamos.',
        'Una tableta sin teclado: arrastra en la pantalla para moverte. Si arrastrar es difícil, trabajen en pareja o usa la pestaña Ajustes para que los glitches sean más lentos y el juego sea más fácil.',
      ],
      assess: [
        '¿Puede el estudiante señalar el código que hace aparecer a los glitches y el que los hace perseguir?',
        '¿Puede explicar qué hace spawnDelay y qué pasa cuando se hace más pequeño?',
        '¿Puede decir por qué el héroe tiene un rato de seguridad después de recibir un golpe?',
        '¿Afinó al menos dos números a propósito y describió cómo se siente ahora el juego?',
      ],
    },
  },
};
