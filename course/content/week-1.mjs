// Week 1 — Hello, Phaser / Hola, Phaser
// Content for BOTH languages lives side by side so they stay in step.
// Code is shared: it is English because that is what the tools use.

export default {
  n: 1,
  dlc: false,
  minutes: 60,
  title: { en: 'Hello, Phaser', es: 'Hola, Phaser' },
  tagline: {
    en: 'Put a hero on the screen and make it move.',
    es: 'Pon un héroe en la pantalla y haz que se mueva.',
  },

  hook: {
    en: 'Glitches are swarming your base and the only one who can stop them is a tiny robot… that cannot move yet. Today you bring it to life. By the end of the hour, a character you control will be running around a game you are writing yourself.',
    es: 'Los glitches están invadiendo tu base y el único que puede detenerlos es un robot diminuto… que todavía no puede moverse. Hoy le das vida. Al terminar la hora, un personaje que tú controlas estará corriendo por un juego que tú mismo escribes.',
  },

  goals: {
    en: [
      'Find your way around the playground: Code, Tweak, Run.',
      'Explain what create() and update() do.',
      'Add a sprite to a game and move it with the keyboard, mouse or touch.',
      'Change numbers, colors and pixel art and see the result right away.',
    ],
    es: [
      'Moverte por el taller: Código, Ajustes, Ejecutar.',
      'Explicar qué hacen create() y update().',
      'Añadir un sprite a un juego y moverlo con el teclado, el ratón o el toque.',
      'Cambiar números, colores y arte de píxeles y ver el resultado al instante.',
    ],
  },

  vocab: [
    { term: 'sprite', es: 'sprite', en_def: 'A picture in a game that can move, like your hero.', es_def: 'Una imagen del juego que puede moverse, como tu héroe.' },
    { term: 'create()', es: 'create()', en_def: 'A block of code that runs once, when the game starts.', es_def: 'Un bloque de código que se ejecuta una vez, cuando empieza el juego.' },
    { term: 'update()', es: 'update()', en_def: 'A block of code that runs again and again, about 60 times every second.', es_def: 'Un bloque de código que se ejecuta una y otra vez, unas 60 veces por segundo.' },
    { term: 'variable', es: 'variable', en_def: 'A name that holds a value so you can use it later, like move.', es_def: 'Un nombre que guarda un valor para usarlo después, como move.' },
    { term: 'velocity', es: 'velocidad', en_def: 'How fast and in which direction something moves.', es_def: 'Qué tan rápido y en qué dirección se mueve algo.' },
  ],

  steps: [
    {
      id: 'hero',
      mode: 'type',
      title: { en: 'Add the hero', es: 'Añade al héroe' },
      text: {
        en: 'create() runs once when the game starts, so it is where we set things up. We use a physics sprite so the hero can move later. The picture named \'hero\' is already made from the pixel art above.',
        es: 'create() se ejecuta una vez cuando empieza el juego, así que aquí preparamos las cosas. Usamos un sprite con física para que el héroe pueda moverse después. La imagen llamada \'hero\' ya está hecha con el arte de píxeles de arriba.',
      },
      edits: [
        {
          replace: {
            from: '// TODO week 1: add the hero / agrega al héroe',
            to: "// The hero. / El héroe.\n    this.hero = this.physics.add.sprite(W / 2, H / 2, 'hero');",
          },
        },
      ],
      result: {
        en: 'Press Run. Your hero appears in the middle of the screen. It cannot move yet.',
        es: 'Presiona Ejecutar. Tu héroe aparece en el centro de la pantalla. Todavía no puede moverse.',
      },
    },
    {
      id: 'bounds',
      mode: 'type',
      title: { en: 'Keep the hero on screen', es: 'Mantén al héroe en pantalla' },
      text: {
        en: 'Without a wall, a fast hero could run right off the screen. These two lines add invisible walls at the edges and tell the game to draw the hero on top of the floor.',
        es: 'Sin una pared, un héroe veloz podría salirse de la pantalla. Estas dos líneas añaden paredes invisibles en los bordes y le dicen al juego que dibuje al héroe encima del piso.',
      },
      edits: [
        {
          insertAfter: "this.hero = this.physics.add.sprite(W / 2, H / 2, 'hero');",
          code: '    this.hero.setCollideWorldBounds(true);\n    this.hero.setDepth(5);',
        },
      ],
    },
    {
      id: 'controls',
      mode: 'type',
      title: { en: 'Connect the controls', es: 'Conecta los controles' },
      text: {
        en: 'stats holds the things about the hero that can change while you play, starting with speed. controls listens to the keyboard, the mouse and touch screens all at once.',
        es: 'stats guarda las cosas del héroe que pueden cambiar mientras juegas, empezando por la velocidad. controls escucha el teclado, el ratón y las pantallas táctiles, todo a la vez.',
      },
      edits: [
        {
          insertAfter: 'this.hero.setDepth(5);',
          code:
            '\n    // Things that can change while you play. / Cosas que cambian mientras juegas.\n' +
            '    this.stats = {\n' +
            '      speed: SETTINGS.heroSpeed,\n' +
            '    };\n' +
            '\n' +
            '    // Keyboard, mouse and touch, all in one. / Teclado, ratón y táctil, todo en uno.\n' +
            '    this.controls = Kit.Controls.create(this);',
        },
      ],
    },
    {
      id: 'move',
      mode: 'type',
      title: { en: 'Move the hero', es: 'Mueve al héroe' },
      text: {
        en: 'update() runs about 60 times every second. Each time, we ask the controls which way the player is pushing (move), and set the hero\'s velocity to match. That is all movement is: a new velocity, 60 times a second.',
        es: 'update() se ejecuta unas 60 veces por segundo. Cada vez, preguntamos a los controles hacia dónde empuja el jugador (move) y ponemos la velocidad del héroe de acuerdo con eso. Eso es todo el movimiento: una nueva velocidad, 60 veces por segundo.',
      },
      edits: [
        {
          replace: {
            from: '// TODO week 1: move the hero / mueve al héroe',
            to:
              '// Read the controls, then move the hero. / Lee los controles y mueve al héroe.\n' +
              '    const move = this.controls.move();\n' +
              '    this.hero.setVelocity(move.x * this.stats.speed, move.y * this.stats.speed);',
          },
        },
      ],
      result: {
        en: 'Press Run, then use the arrow keys, WASD, or drag with your finger or mouse. Your hero moves!',
        es: 'Presiona Ejecutar y usa las flechas, WASD, o arrastra con el dedo o el ratón. ¡Tu héroe se mueve!',
      },
    },
  ],

  tweaks: {
    en: [
      'In SETTINGS, change heroSpeed to 80, then to 400. Press Run each time. Which feels best?',
      'Open the Tweak tab and drag the heroSpeed slider. Look at the Code tab: the number changed there too.',
      'Change heroColor to a color you like with the color picker in the Tweak tab.',
    ],
    es: [
      'En SETTINGS, cambia heroSpeed a 80 y luego a 400. Presiona Ejecutar cada vez. ¿Cuál se siente mejor?',
      'Abre la pestaña Ajustes y mueve el control de heroSpeed. Mira la pestaña Código: el número también cambió allí.',
      'Cambia heroColor a un color que te guste con el selector de color de la pestaña Ajustes.',
    ],
  },

  makeItYours: {
    en: [
      'Redesign your hero. Find HERO_ART and change letters. a is the main color, k is dark, w is white, and . is empty. Make it a wizard, a cat, a rocket! Stuck? Press the Art button in the playground to open the Pixel Art Editor: draw with the mouse or your finger, then copy the code.',
      'Redesign the glitch the same way in GLITCH_ART. You will fight it next week.',
      'Pick a background color and glitch color that make the game look like a world you want to play in.',
    ],
    es: [
      'Rediseña a tu héroe. Busca HERO_ART y cambia letras. a es el color principal, k es oscuro, w es blanco y . es vacío. ¡Hazlo un mago, un gato, un cohete! ¿Te cuesta? Presiona el botón Arte en el taller para abrir el Editor de arte de píxeles: dibuja con el ratón o con el dedo y luego copia el código.',
      'Rediseña el glitch de la misma manera en GLITCH_ART. Lo combatirás la próxima semana.',
      'Elige un color de fondo y un color de glitch que hagan que el juego parezca un mundo en el que quieras jugar.',
    ],
  },

  stretch: {
    en: [
      'Give the hero a second speed: make it faster while the player holds the Shift key. (Hint: this.input.keyboard.addKey(\'SHIFT\').isDown)',
      'Make the hero start in a corner instead of the middle by changing the numbers in sprite(...).',
    ],
    es: [
      'Dale al héroe una segunda velocidad: que sea más rápido mientras el jugador mantiene presionada la tecla Shift. (Pista: this.input.keyboard.addKey(\'SHIFT\').isDown)',
      'Haz que el héroe empiece en una esquina en lugar del centro cambiando los números en sprite(...).',
    ],
  },

  debugTip: {
    en: 'Nothing happens when you press Run? Look under the game for a red message. It tells you the line number. Click the message to jump straight to that line. Most bugs this week are a missing quote, bracket or semicolon.',
    es: '¿No pasa nada al presionar Ejecutar? Mira debajo del juego si hay un mensaje rojo. Te dice el número de línea. Haz clic en el mensaje para saltar directo a esa línea. La mayoría de los errores de esta semana son una comilla, un paréntesis o un punto y coma que falta.',
  },

  facilitator: {
    en: {
      before: [
        'Open the playground yourself on one of the student devices and press Run once. Confirm the game appears and sound works.',
        'Decide pairs or solo. Pairs work well: one types, one reads aloud, and they swap at each step.',
        'Have the checkpoint dropdown ready: "Week 2 start" is the finished code from this week for anyone who needs to catch up.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: tell the story, then play the finished game for one minute on the projector. Ask: "what would you change?"' },
        { min: '5–15', text: 'Tour: the Code and Tweak tabs, the Run button, the red error bar. Have everyone press Run and change heroSpeed.' },
        { min: '15–40', text: 'Build steps 1–4. Do each step together: read it, type it, run it, predict what will happen before pressing Run.' },
        { min: '40–55', text: 'Make it yours: pixel art and colors. This is where students become invested, so protect this time.' },
        { min: '55–60', text: 'Share: a volunteer shows their hero. Ask each pair to say one thing they learned and one thing they want to change next week.' },
      ],
      talkingPoints: [
        'create() is the setup crew who builds the stage before the show. update() is the show: it replays over and over.',
        'Computers do exactly what the code says. When something is wrong, the code is not "broken", it is doing something different from what we meant. Debugging is detective work.',
        'Typing code carefully is a real skill. Capital letters, dots and brackets all matter.',
      ],
      pitfalls: [
        'Typos in names: this.hero vs this.Hero. The error bar will say "is not defined" or "is not a function". Read the line number together.',
        'Pasting over the wrong line. Steps say exactly which line to find. Use the page zoom or the A+ button for readability.',
        'A student on a tablet without a keyboard: pair them with someone who has one, or use the Tweak tab and the checkpoints so they still participate fully.',
        'Spanish speakers: the code stays in English. Point out the Spanish comments next to the English ones and encourage reading both.',
      ],
      assess: [
        'Can the student point to the line that makes the hero move and say what it does?',
        'Can they explain the difference between create() and update() in their own words?',
        'Did they change at least one number and one piece of art on purpose?',
      ],
    },
    es: {
      before: [
        'Abre el taller tú mismo en uno de los dispositivos de los estudiantes y presiona Ejecutar una vez. Confirma que el juego aparece y que el sonido funciona.',
        'Decide si trabajan en parejas o solos. Las parejas funcionan bien: uno escribe, el otro lee en voz alta, y cambian en cada paso.',
        'Ten listo el menú de puntos de control: "Inicio de la semana 2" es el código terminado de esta semana para quien necesite ponerse al día.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: cuenta la historia y juega el juego terminado durante un minuto en el proyector. Pregunta: "¿qué cambiarían?"' },
        { min: '5–15', text: 'Recorrido: las pestañas Código y Ajustes, el botón Ejecutar, la barra roja de errores. Que todos presionen Ejecutar y cambien heroSpeed.' },
        { min: '15–40', text: 'Pasos 1–4. Haz cada paso en conjunto: léanlo, escríbanlo, ejecútenlo, y predigan qué pasará antes de presionar Ejecutar.' },
        { min: '40–55', text: 'Hazlo tuyo: arte de píxeles y colores. Aquí los estudiantes se enganchan, así que protege este tiempo.' },
        { min: '55–60', text: 'Compartir: un voluntario muestra su héroe. Cada pareja dice una cosa que aprendió y una cosa que quiere cambiar la próxima semana.' },
      ],
      talkingPoints: [
        'create() es el equipo que arma el escenario antes de la función. update() es la función: se repite una y otra vez.',
        'Las computadoras hacen exactamente lo que dice el código. Cuando algo sale mal, el código no está "roto": hace algo distinto de lo que queríamos. Depurar es trabajo de detective.',
        'Escribir código con cuidado es una habilidad real. Las mayúsculas, los puntos y los paréntesis importan.',
      ],
      pitfalls: [
        'Errores de escritura en los nombres: this.hero vs this.Hero. La barra de errores dirá "is not defined" o "is not a function". Lean juntos el número de línea.',
        'Pegar sobre la línea equivocada. Los pasos dicen exactamente qué línea buscar. Usa el zoom de la página o el botón A+ para leer mejor.',
        'Un estudiante en una tableta sin teclado: ponlo con alguien que tenga uno, o usa la pestaña Ajustes y los puntos de control para que participe por completo.',
        'Hispanohablantes: el código queda en inglés. Señala los comentarios en español junto a los de inglés y anímalos a leer ambos.',
      ],
      assess: [
        '¿Puede el estudiante señalar la línea que mueve al héroe y decir qué hace?',
        '¿Puede explicar con sus palabras la diferencia entre create() y update()?',
        '¿Cambió al menos un número y una parte del arte a propósito?',
      ],
    },
  },
};
