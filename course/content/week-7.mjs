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

  hook: {
    en: 'You beat the glitches. They sent their leader. It is huge, it is gold, and every few seconds it blasts a ring of deadly bolts in all directions. Today you build the boss fight you have always wanted to play: a health bar that shrinks, a ring you have to dodge, and a giant explosion when you win. No boss yet? No problem. You can do this week even if you skipped other weeks. Pick "Week 7 start" in the week picker.',
    es: 'Ya venciste a los glitches. Ahora mandaron a su líder. Es enorme, es dorado y cada pocos segundos lanza un anillo de rayos mortales en todas direcciones. Hoy construyes la pelea contra el jefe que siempre quisiste jugar: una barra de vida que se encoge, un anillo que debes esquivar y una explosión gigante cuando ganes. ¿Todavía no tienes jefe? No hay problema. Puedes hacer esta semana aunque te hayas saltado otras. Elige "Inicio de la semana 7" en el selector de semanas.',
  },

  goals: {
    en: [
      'Use % (modulo) to make something happen every few waves.',
      'Use a loop and an angle to shoot a ring of bolts.',
      'Draw a health bar from a ratio: hp / maxHp.',
      'Explain what makes a boss fight fair and fun.',
    ],
    es: [
      'Usar % (módulo) para que algo pase cada cierto número de oleadas.',
      'Usar un bucle y un ángulo para disparar un anillo de rayos.',
      'Dibujar una barra de vida con una razón: hp / maxHp.',
      'Explicar qué hace que la pelea contra un jefe sea justa y divertida.',
    ],
  },

  vocab: [
    { term: 'modulo (%)', es: 'módulo (%)', en_def: 'The remainder left over after dividing. 7 % 3 is 1. When wave % 3 is 0, the wave divides evenly by 3.', es_def: 'El resto que sobra al dividir. 7 % 3 es 1. Cuando wave % 3 es 0, la oleada se divide exacto entre 3.' },
    { term: 'loop', es: 'bucle', en_def: 'Code that repeats. The for loop in fireBolts runs 8 times, once for each bolt.', es_def: 'Código que se repite. El bucle for de fireBolts se ejecuta 8 veces, una por cada rayo.' },
    { term: 'angle (radians)', es: 'ángulo (radianes)', en_def: 'A direction, written as a number. A half circle is Math.PI, so a full circle is Math.PI * 2.', es_def: 'Una dirección escrita como número. Media vuelta es Math.PI, así que una vuelta completa es Math.PI * 2.' },
    { term: 'ratio', es: 'razón', en_def: 'One number divided by another, like hp / maxHp. Full health gives 1, half health gives 0.5, zero health gives 0.', es_def: 'Un número dividido entre otro, como hp / maxHp. Vida llena da 1, media vida da 0.5, sin vida da 0.' },
    { term: 'ternary ? :', es: 'ternario ? :', en_def: 'A tiny if/else that picks one of two values: glitch.isBoss ? 200 : 10 means 200 for a boss, otherwise 10.', es_def: 'Un if/else pequeñito que elige uno de dos valores: glitch.isBoss ? 200 : 10 significa 200 si es jefe, y si no, 10.' },
  ],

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
        en: 'The boss reuses the glitch pixel art, drawn bigger (each pixel is 10 screen pixels instead of 4) and in gold, plus a red bolt for its attacks. You can give it its own pixel art later!',
        es: 'El jefe reutiliza el arte del glitch, dibujado más grande (cada píxel mide 10 píxeles de pantalla en vez de 4) y en dorado, más un rayo rojo para sus ataques. ¡Después puedes darle su propio arte de píxeles!',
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
            '    if (this.boss) return; // only one boss at a time\n' +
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

  tweaks: {
    en: [
      'Set bossEvery to 2 so the boss comes after only one wave. Use this while you are building and testing. (Wave 2 starts 20 seconds after the game starts.)',
      'Try bossHealth at 10, then at 100. Which fight feels too short? Which one feels too long? Find the number that feels just right.',
      'Open the Tweak tab and set heroHealth to 10. Now you can stand still for a moment and study how the ring of bolts spreads out.',
      'Set bulletDamage to 3 and fireDelay to 200 and watch the boss melt. Then put them back. Is a fight fun when it is this easy?',
    ],
    es: [
      'Pon bossEvery en 2 para que el jefe llegue después de una sola oleada. Úsalo mientras construyes y pruebas. (La oleada 2 empieza 20 segundos después de iniciar el juego.)',
      'Prueba bossHealth en 10 y luego en 100. ¿Cuál pelea se siente demasiado corta? ¿Cuál se siente demasiado larga? Busca el número que se siente justo.',
      'Abre la pestaña Ajustes y pon heroHealth en 10. Así puedes quedarte quieto un momento y ver cómo se abre el anillo de rayos.',
      'Pon bulletDamage en 3 y fireDelay en 200 y mira cómo se derrite el jefe. Luego déjalos como estaban. ¿Es divertida una pelea tan fácil?',
    ],
  },

  makeItYours: {
    en: [
      'Give the boss its own face. Copy GLITCH_ART and paste it as a new array called BOSS_ART. Change the letters (a is the main color, k is dark, w is white). Then, in makeArt, change GLITCH_ART to BOSS_ART in the line with \'boss\'. Keep it 10 letters wide and 10 rows tall. Tip: the Art button opens a pixel art editor that writes the BOSS_ART code for you.',
      'Change the boss color: find \'#ffcc33\' in the Kit.pixelTexture call for \'boss\' and pick a new one. The health bar and the warning banner are gold too, so find 0xffcc33 in drawBossBar and \'#ffcc33\' in spawnBoss to match.',
      'Make the attack yours. In fireBolts, change the 160 (bolt speed) and the 2500 in spawnBoss (time between rings). Or change the red \'#ff5555\' in the \'bolt\' line of makeArt.',
      'Rename your boss. Change boss: in TEXT, in both English and Spanish. Try something scary or something silly.',
    ],
    es: [
      'Dale al jefe su propia cara. Copia GLITCH_ART y pégalo como un arreglo nuevo llamado BOSS_ART. Cambia las letras (a es el color principal, k es oscuro, w es blanco). Luego, en makeArt, cambia GLITCH_ART por BOSS_ART en la línea de \'boss\'. Mantenlo de 10 letras de ancho y 10 filas de alto. Consejo: el botón Arte abre un editor de píxeles que escribe el código de BOSS_ART por ti.',
      'Cambia el color del jefe: busca \'#ffcc33\' en la llamada a Kit.pixelTexture de \'boss\' y elige uno nuevo. La barra de vida y el aviso también son dorados, así que busca 0xffcc33 en drawBossBar y \'#ffcc33\' en spawnBoss para que combinen.',
      'Haz el ataque a tu estilo. En fireBolts, cambia el 160 (velocidad de los rayos) y el 2500 en spawnBoss (tiempo entre anillos). O cambia el rojo \'#ff5555\' en la línea de \'bolt\' de makeArt.',
      'Ponle nombre a tu jefe. Cambia boss: en TEXT, tanto en inglés como en español. Prueba algo de miedo o algo chistoso.',
    ],
  },

  stretch: {
    en: [
      'Change the ring size: 4 bolts, 12 bolts, 16 bolts. Careful: the loop count and the angle must match, because bolts times angle should add up to a full circle (Math.PI * 2). Hint: the angle between bolts is a full circle divided by the number of bolts. Try a variable such as count at the top of fireBolts.',
      'Make a spinning ring. Hint: save a number such as this.twist (start it at 0 in spawnBoss), add it to angle in fireBolts, and make it a little bigger after every ring (try + 0.2).',
      'Make an angry boss: when it has less than half its health, it walks faster. Hint: in onBulletHitsGlitch, after glitch.hp -= this.stats.damage, check glitch.isBoss and use a ternary like glitch.hp < glitch.maxHp / 2 ? 80 : 40 for glitch.speed. The update() method reads glitch.speed every frame.',
    ],
    es: [
      'Cambia el tamaño del anillo: 4 rayos, 12 rayos, 16 rayos. Cuidado: el número de vueltas del bucle y el ángulo deben coincidir, porque rayos por ángulo debe sumar una vuelta completa (Math.PI * 2). Pista: el ángulo entre rayos es una vuelta completa dividida entre el número de rayos. Prueba una variable como count al inicio de fireBolts.',
      'Haz un anillo que gire. Pista: guarda un número como this.twist (empiézalo en 0 en spawnBoss), súmalo a angle en fireBolts y hazlo un poco mayor después de cada anillo (prueba + 0.2).',
      'Haz un jefe enojado: cuando le queda menos de la mitad de la vida, camina más rápido. Pista: en onBulletHitsGlitch, después de glitch.hp -= this.stats.damage, revisa glitch.isBoss y usa un ternario como glitch.hp < glitch.maxHp / 2 ? 80 : 40 para glitch.speed. El método update() lee glitch.speed en cada cuadro.',
    ],
  },

  sections: [
    {
      title: { en: 'Think like a boss designer', es: 'Piensa como diseñador de jefes' },
      items: {
        en: [
          'A boss should feel like a big moment. It gets its own color, its own size, a warning banner and a health bar so the player knows what is happening.',
          'A good attack is telegraphed: the player gets a clue before it hurts. Our ring starts at the boss and moves out slowly, and a new ring comes only every 2.5 seconds, so you can see it and dodge.',
          'A fair fight can be won with skill, not just luck. If you cannot dodge it, it is not fair. If you never get hit, it is not exciting. Playtest with a friend and ask: "Did that feel fair?"',
          'Skipped other weeks? Each week has its own start checkpoint in the week picker, so you can jump straight to this week or to week 8.',
        ],
        es: [
          'Un jefe debe sentirse como un gran momento. Tiene su propio color, su propio tamaño, un aviso y una barra de vida para que el jugador sepa lo que pasa.',
          'Un buen ataque da una pista antes de lastimar. Nuestro anillo sale del jefe y avanza despacio, y un anillo nuevo llega solo cada 2.5 segundos, así que puedes verlo y esquivarlo.',
          'Una pelea justa se gana con habilidad, no solo con suerte. Si no se puede esquivar, no es justa. Si nunca te golpean, no es emocionante. Prueba con un amigo y pregunta: "¿Se sintió justo?"',
          '¿Te saltaste otras semanas? Cada semana tiene su propio punto de inicio en el selector de semanas, así que puedes saltar directo a esta semana o a la semana 8.',
        ],
      },
    },
  ],

  debugTip: {
    en: 'The boss never shows up? Check bossEvery in SETTINGS. A boss only comes on waves that divide evenly by it, and wave 2 starts 20 seconds into the game. If the red bar says something about null, the code is using this.boss when there is no boss. Make sure drawBossBar has the line if (!this.boss) return, and that fireBolts checks !this.boss too. Boss shows but never shoots? Check that the spelling of fireBolts matches in both places.',
    es: '¿El jefe nunca aparece? Revisa bossEvery en SETTINGS. Un jefe solo llega en las oleadas que se dividen exacto entre ese número, y la oleada 2 empieza 20 segundos después de iniciar. Si la barra roja habla de null, el código está usando this.boss cuando no hay jefe. Asegúrate de que drawBossBar tenga la línea if (!this.boss) return, y de que fireBolts también revise !this.boss. ¿El jefe sale pero no dispara? Revisa que fireBolts se escriba igual en los dos lugares.',
  },

  facilitator: {
    en: {
      before: [
        'This week is optional. Offer it to students who finished the main game, and offer week 8 to anyone who wants to skip ahead. Each week has a start checkpoint in the week picker, so a student who skipped week 7 can pick "Week 8 start" and still do week 8 with a full boss.',
        'Play the finished boss yourself once with bossEvery at 2. Know what the ring looks like and how long the fight takes.',
        'Tell students to set bossEvery to 2 while testing so they do not wait 40 seconds to see their work. They can set it back later.',
        'For tablet-only or absent students: the Tweak tab covers bossEvery and bossHealth with sliders, the "Catch up" button loads the finished code, and a pair can share one keyboard.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: show a finished boss fight on the projector. Ask: "What makes this feel different from a normal wave?" Write the answers on the board.' },
        { min: '5–15', text: 'Steps 1–3: settings, art and setup. Do these together and set bossEvery to 2. Explain that % gives the remainder, using wave % 3 on waves 1 to 6.' },
        { min: '15–30', text: 'Steps 4–5: summon the boss and fire the ring. Pause on the loop. Use a pizza with 8 slices to show why each bolt is 45 degrees apart.' },
        { min: '30–40', text: 'Steps 6–7: the health bar and beating the boss. Ask students to predict what the bar looks like at half health before they test.' },
        { min: '40–52', text: 'Make it yours and tweaks: boss art, color, speed, name. Walk around and help with BOSS_ART typos.' },
        { min: '52–60', text: 'Share and reflect: pairs swap and play each other\'s boss. Ask: "Was it fair? What would you change to make it more fun?"' },
      ],
      talkingPoints: [
        'Modulo is a clock: after 12 comes 1 again. wave % 3 === 0 is true every third wave, just like a clock hand returns to the same spot.',
        'Math.PI / 4 is 45 degrees. A full circle is 360. Cut it into 8 slices like a pizza and each slice is 45. The loop walks around the pizza, sending one bolt down each slice line.',
        'hp / maxHp turns "30 out of 30" and "15 out of 30" into 1 and 0.5. The bar width is the full width times that number, so one formula works for any boss health.',
        'Game design is about feelings, not only code. Telegraphing an attack, a fair fight and a big reward are choices designers make. Students are now designers.',
      ],
      pitfalls: [
        'Parentheses in angle = i * (Math.PI / 4). Without them the math still works, but a missing bracket gives a red error. Read the line number together.',
        'Changing 8 but not Math.PI / 4 (or the other way round) leaves a gap in the ring or stacks bolts on top of each other. This is a good bug to talk about.',
        'Two bosses at once: with bossEvery at 2 and a slow fight, a second boss can arrive while the first is alive. Only the newest boss gets the health bar, and you may see double rings. It is a quirk, not a typo. Raise bossEvery or lower bossHealth, or kill the boss before the next wave.',
        'Forgetting to set bossEvery back. If the student wants the normal game, 3 is the right number.',
        'A student on a tablet without a keyboard: pair them with a student who types, and let them drive the Tweak tab sliders for bossEvery and bossHealth. They help design the fight too.',
      ],
      assess: [
        'Can the student explain, in their own words, why wave % bossEvery === 0 brings a boss every few waves?',
        'Can they point to the line that makes the ring of bolts, and say what changing the 8 or the Math.PI / 4 would do?',
        'Did they change at least one thing on purpose (color, art, speed, health) and say why it makes the fight better?',
      ],
    },
    es: {
      before: [
        'Esta semana es opcional. Ofrécela a los estudiantes que terminaron el juego principal, y ofrece la semana 8 a quien quiera adelantarse. Cada semana tiene un punto de inicio en el selector de semanas, así que un estudiante que se saltó la semana 7 puede elegir "Inicio de la semana 8" y hacer la semana 8 con un jefe completo.',
        'Juega tú mismo el jefe terminado una vez con bossEvery en 2. Conoce cómo se ve el anillo y cuánto dura la pelea.',
        'Pide a los estudiantes que pongan bossEvery en 2 mientras prueban para no esperar 40 segundos para ver su trabajo. Después pueden volver a ponerlo como estaba.',
        'Para estudiantes con solo una tableta o que faltaron: la pestaña Ajustes cubre bossEvery y bossHealth con controles deslizantes, el botón "Ponerme al día" carga el código terminado y una pareja puede compartir un teclado.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: muestra una pelea contra el jefe ya terminada en el proyector. Pregunta: "¿Qué lo hace diferente de una oleada normal?" Anota las respuestas en el pizarrón.' },
        { min: '5–15', text: 'Pasos 1–3: ajustes, arte y preparación. Háganlos en conjunto y pongan bossEvery en 2. Explica que % da el resto, usando wave % 3 en las oleadas 1 a 6.' },
        { min: '15–30', text: 'Pasos 4–5: invocar al jefe y disparar el anillo. Detente en el bucle. Usa una pizza de 8 rebanadas para mostrar por qué cada rayo está a 45 grados del siguiente.' },
        { min: '30–40', text: 'Pasos 6–7: la barra de vida y derrotar al jefe. Pide que predigan cómo se ve la barra con media vida antes de probar.' },
        { min: '40–52', text: 'Hazlo tuyo y ajustes: arte, color, velocidad y nombre del jefe. Camina por el salón y ayuda con los errores al escribir BOSS_ART.' },
        { min: '52–60', text: 'Compartir y reflexionar: las parejas se intercambian y juegan el jefe del otro. Pregunta: "¿Fue justo? ¿Qué cambiarías para que sea más divertido?"' },
      ],
      talkingPoints: [
        'El módulo es un reloj: después del 12 vuelve el 1. wave % 3 === 0 es verdadero cada tres oleadas, igual que la manecilla vuelve al mismo lugar.',
        'Math.PI / 4 son 45 grados. Una vuelta completa es 360. Córtala en 8 rebanadas como una pizza y cada rebanada mide 45. El bucle da la vuelta a la pizza y manda un rayo por cada línea de corte.',
        'hp / maxHp convierte "30 de 30" y "15 de 30" en 1 y 0.5. El ancho de la barra es el ancho total por ese número, así que una sola fórmula sirve para cualquier vida del jefe.',
        'El diseño de juegos trata de emociones, no solo de código. Dar una pista antes de un ataque, una pelea justa y una gran recompensa son decisiones de diseñadores. Los estudiantes ya son diseñadores.',
      ],
      pitfalls: [
        'Los paréntesis en angle = i * (Math.PI / 4). Sin ellos la matemática igual funciona, pero un paréntesis que falta da un error rojo. Lean juntos el número de línea.',
        'Cambiar el 8 pero no Math.PI / 4 (o al revés) deja un hueco en el anillo o apila rayos unos sobre otros. Es un buen error para conversar.',
        'Dos jefes a la vez: con bossEvery en 2 y una pelea lenta, puede llegar un segundo jefe mientras el primero sigue vivo. Solo el jefe más nuevo tiene la barra de vida y puede haber anillos dobles. Es una rareza, no un error de escritura. Sube bossEvery, baja bossHealth o derrota al jefe antes de la siguiente oleada.',
        'Olvidar volver a poner bossEvery. Si el estudiante quiere el juego normal, el número correcto es 3.',
        'Un estudiante en una tableta sin teclado: ponlo con alguien que escriba y deja que maneje los controles deslizantes de bossEvery y bossHealth en Ajustes. También ayuda a diseñar la pelea.',
      ],
      assess: [
        '¿Puede el estudiante explicar con sus palabras por qué wave % bossEvery === 0 trae un jefe cada cierto número de oleadas?',
        '¿Puede señalar la línea que crea el anillo de rayos y decir qué pasaría si cambia el 8 o el Math.PI / 4?',
        '¿Cambió al menos una cosa a propósito (color, arte, velocidad, vida) y explicó por qué mejora la pelea?',
      ],
    },
  },
};
