// Week 8 (optional DLC) — Make it yours / Hazlo tuyo
// Steps are written. Prose sections follow the shape of week-1.mjs.
// Kit.Storage (play/kit.js) saves the high score safely in the browser.

export default {
  n: 8,
  dlc: true,
  minutes: 60,
  title: { en: 'Make it yours', es: 'Hazlo tuyo' },
  tagline: {
    en: 'A title screen, a saved high score, a new upgrade and a game with your own stamp on it.',
    es: 'Una pantalla de título, un récord guardado, una mejora nueva y un juego con tu propio sello.',
  },

  hook: {
    en: 'Your game works. Now make it unmistakably yours. Today it gets a title screen, a high score that is still there tomorrow, and a brand new upgrade you invent. Then we look back at what you built, because you started with an empty screen and now you have a real game. Skipped week 7? No problem. Pick "Week 8 start" in the week picker and you will have the boss already in place.',
    es: 'Tu juego funciona. Ahora haz que sea inconfundiblemente tuyo. Hoy tendrá una pantalla de título, un récord que sigue ahí mañana y una mejora nueva que tú inventas. Luego miramos atrás lo que construiste, porque empezaste con una pantalla vacía y ahora tienes un juego de verdad. ¿Te saltaste la semana 7? No hay problema. Elige "Inicio de la semana 8" en el selector de semanas y ya tendrás al jefe en su lugar.',
  },

  goals: {
    en: [
      'Add a second scene to a game: a title screen.',
      'Save the best score with Kit.Storage so it is still there next time.',
      'Add a new upgrade by adding one line to a list.',
      'Look back at what you built and choose what to learn next.',
    ],
    es: [
      'Añadir una segunda escena a un juego: una pantalla de título.',
      'Guardar el mejor puntaje con Kit.Storage para que siga ahí la próxima vez.',
      'Añadir una mejora nueva agregando una sola línea a una lista.',
      'Mirar atrás lo que construiste y elegir qué aprender después.',
    ],
  },

  vocab: [
    { term: 'scene', es: 'escena', en_def: 'One screen of a game, like a title screen or the main game. A game can have many scenes and switch between them.', es_def: 'Una pantalla de un juego, como la pantalla de título o el juego principal. Un juego puede tener muchas escenas y cambiar entre ellas.' },
    { term: 'storage', es: 'almacenamiento', en_def: 'A place where the browser keeps values after you close the page. It is saved on this device only.', es_def: 'Un lugar donde el navegador guarda valores después de cerrar la página. Se guarda solo en este dispositivo.' },
    { term: 'key', es: 'clave', en_def: 'The name a saved value goes under, like \'highScore\'. You must spell it exactly the same to get the value back.', es_def: 'El nombre bajo el que se guarda un valor, como \'highScore\'. Debes escribirlo exactamente igual para recuperar el valor.' },
    { term: 'array (list)', es: 'arreglo (lista)', en_def: 'Many things in one row, written in square brackets. The upgrades are a list, so adding one more thing is one new line.', es_def: 'Muchas cosas en una fila, escritas entre corchetes. Las mejoras son una lista, así que agregar una más es una línea nueva.' },
    { term: 'remix', es: 'remix', en_def: 'Taking something that exists and changing it to make it your own.', es_def: 'Tomar algo que ya existe y cambiarlo para hacerlo tuyo.' },
  ],

  steps: [
    {
      id: 'words',
      mode: 'type',
      title: { en: 'New words', es: 'Palabras nuevas' },
      text: {
        en: 'Add the words for the title screen, the best score, and a new upgrade. Add the English ones under boss, then the Spanish ones under the Spanish boss line.',
        es: 'Agrega las palabras para la pantalla de título, el mejor puntaje y una mejora nueva. Agrega las de inglés debajo de boss y las de español debajo de la línea boss en español.',
      },
      edits: [
        {
          insertAfter: "boss: 'BOSS INCOMING!',",
          code:
            "    title: 'GLITCH DEFENDERS', best: 'Best', start: 'Tap or press SPACE to start',\n" +
            "    life: 'Extra heart',",
        },
        {
          insertAfter: "boss: '¡LLEGA EL JEFE!',",
          code:
            "    title: 'GLITCH DEFENDERS', best: 'Récord', start: 'Toca o presiona ESPACIO para empezar',\n" +
            "    life: 'Corazón extra',",
        },
      ],
    },
    {
      id: 'title-screen',
      mode: 'paste',
      title: { en: 'A title screen', es: 'Una pantalla de título' },
      text: {
        en: 'A game can have more than one scene. This second scene is the title screen: it shows your hero and a glitch face to face, the best score saved on this device, and starts the game when you tap or press SPACE. Kit.Storage.get remembers values between plays, even after you close the page.',
        es: 'Un juego puede tener más de una escena. Esta segunda escena es la pantalla de título: muestra a tu héroe y a un glitch cara a cara, el mejor puntaje guardado en este dispositivo y empieza el juego cuando tocas o presionas ESPACIO. Kit.Storage.get recuerda valores entre partidas, incluso después de cerrar la página.',
      },
      edits: [
        {
          insertBefore: '// ===== START THE GAME',
          code:
            '// ===== THE TITLE SCREEN / LA PANTALLA DE TÍTULO =====\n' +
            'class TitleScene extends Phaser.Scene {\n' +
            '  constructor() {\n' +
            "    super('Title');\n" +
            '  }\n' +
            '\n' +
            '  create() {\n' +
            '    const W = this.scale.width;\n' +
            '    const H = this.scale.height;\n' +
            '\n' +
            '    makeArt(this);\n' +
            "    this.add.image(W / 2, H / 2, 'floor');\n" +
            "    this.add.image(W / 2 - 110, H / 2 + 20, 'hero').setScale(2);\n" +
            "    this.add.image(W / 2 + 110, H / 2 + 20, 'glitch').setScale(2);\n" +
            '\n' +
            '    this.add.text(W / 2, H / 2 - 120, words.title,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '56px', fontStyle: 'bold', color: SETTINGS.heroColor })\n" +
            '      .setOrigin(0.5);\n' +
            "    const best = Kit.Storage.get('highScore', 0);\n" +
            "    this.add.text(W / 2, H / 2 - 60, words.best + ': ' + best,\n" +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '24px', color: '#ffe680' })\n" +
            '      .setOrigin(0.5);\n' +
            '\n' +
            '    const start = this.add.text(W / 2, H / 2 + 130, words.start,\n' +
            "      { fontFamily: 'system-ui, sans-serif', fontSize: '22px', color: '#ffffff' })\n" +
            '      .setOrigin(0.5);\n' +
            '    this.tweens.add({ targets: start, alpha: 0.3, duration: 700, yoyo: true, repeat: -1 });\n' +
            '\n' +
            "    this.input.once('pointerdown', () => this.scene.start('Main'));\n" +
            "    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Main'));\n" +
            '  }\n' +
            '}\n',
        },
        {
          replace: { from: 'scene: [MainScene],', to: 'scene: [TitleScene, MainScene],' },
        },
      ],
      result: {
        en: 'Press Run. The title screen appears first. Tap to play.',
        es: 'Presiona Ejecutar. Primero aparece la pantalla de título. Toca para jugar.',
      },
    },
    {
      id: 'high-score',
      mode: 'type',
      title: { en: 'Remember the best score', es: 'Recuerda el mejor puntaje' },
      text: {
        en: 'When the game ends, compare the score with the saved best. If the new score is higher, save it with Kit.Storage.set. Then show both on the game-over screen. Math.max picks the bigger of two numbers.',
        es: 'Cuando termina el juego, compara el puntaje con el mejor guardado. Si el nuevo es mayor, guárdalo con Kit.Storage.set. Luego muestra los dos en la pantalla de fin de juego. Math.max elige el mayor de dos números.',
      },
      edits: [
        {
          insertAfter: "playSound('gameover');",
          code:
            '\n    // Remember the best score. / Recuerda el mejor puntaje.\n' +
            "    const best = Kit.Storage.get('highScore', 0);\n" +
            "    if (this.score > best) Kit.Storage.set('highScore', this.score);",
        },
        {
          replace: {
            from: "this.add.text(W / 2, H / 2 + 20, words.score + ': ' + this.score,",
            to: "this.add.text(W / 2, H / 2 + 20, words.score + ': ' + this.score + '   ' + words.best + ': ' + Math.max(best, this.score),",
          },
        },
      ],
      result: {
        en: 'Play a game, lose, and go back to the title screen by reloading with Run. Your best score is there. Beat it!',
        es: 'Juega una partida, pierde y vuelve a la pantalla de título presionando Ejecutar. Tu mejor puntaje está ahí. ¡Supéralo!',
      },
    },
    {
      id: 'new-upgrade',
      mode: 'type',
      title: { en: 'Invent a new upgrade', es: 'Inventa una mejora nueva' },
      text: {
        en: 'The upgrade list is just a list of cards. Add one more: Extra heart, which raises your maximum health and heals one. Notice you only added one line. That is the power of building things as lists.',
        es: 'La lista de mejoras es solo una lista de cartas. Agrega una más: Corazón extra, que sube tu vida máxima y cura uno. Fíjate que solo agregaste una línea. Ese es el poder de construir cosas como listas.',
      },
      edits: [
        {
          insertAfter: '{ label: words.heal,',
          code: '      { label: words.life, apply: () => { this.stats.maxHealth += 1; this.stats.health += 1; } },',
        },
      ],
    },
  ],

  tweaks: {
    en: [
      'Change heroColor in the Tweak tab. The title screen, the hero and the title words all change color. (The title text uses heroColor too.)',
      'Set heroHealth to 1, play until you lose, then set it back. This is the fastest way to test that your best score is saved.',
      'Change bgColor and glitchColor to build a world with its own mood: a spooky night, a candy land, a deep sea. Look at the title screen to see the result first.',
      'Try glitchSpeed, spawnDelay and bossEvery together to build the difficulty you want. Ask a friend to play it and say if it feels easy, fair or too hard.',
    ],
    es: [
      'Cambia heroColor en la pestaña Ajustes. La pantalla de título, el héroe y las palabras del título cambian de color. (El texto del título también usa heroColor.)',
      'Pon heroHealth en 1, juega hasta perder y luego vuelve a ponerlo como estaba. Es la forma más rápida de comprobar que tu mejor puntaje se guarda.',
      'Cambia bgColor y glitchColor para crear un mundo con su propio ambiente: una noche de misterio, un país de dulces, el fondo del mar. Mira primero la pantalla de título para ver el resultado.',
      'Prueba glitchSpeed, spawnDelay y bossEvery juntos para crear la dificultad que quieres. Pide a un amigo que lo juegue y diga si se siente fácil, justo o demasiado difícil.',
    ],
  },

  makeItYours: {
    en: [
      'Draw a new hero in HERO_ART. It shows up in the game and on the title screen. Try a wizard, a cat or a rocket. (a is the main color, k is dark, w is white, and . is empty.)',
      'Remix the glitches. Redraw GLITCH_ART and change glitchColor. Make them faster or tougher with glitchSpeed and glitchHealth. The boss uses GLITCH_ART too, unless you made your own boss art last week.',
      'Rewrite the words in TEXT: your game\'s name in title, the GLITCHED! message in gameOver, the hint. Remember to change both English and Spanish.',
      'Invent a second upgrade card. Add a line to the upgrades list in levelUp, like { label: words.myCard, apply: () => { this.stats.damage += 2; } }. Add myCard to TEXT in both languages. The stats you can change are speed, fireDelay (lower is faster), damage, health and maxHealth. Only 3 random cards show at each level-up, so you may need a few levels to see yours.',
    ],
    es: [
      'Dibuja un héroe nuevo en HERO_ART. Aparece en el juego y en la pantalla de título. Prueba un mago, un gato o un cohete. (a es el color principal, k es oscuro, w es blanco y . es vacío.)',
      'Haz un remix de los glitches. Redibuja GLITCH_ART y cambia glitchColor. Hazlos más rápidos o más duros con glitchSpeed y glitchHealth. El jefe también usa GLITCH_ART, a menos que la semana pasada hicieras tu propio arte para el jefe.',
      'Reescribe las palabras en TEXT: el nombre de tu juego en title, el mensaje de ¡GLITCHEADO! en gameOver, la pista. Recuerda cambiar tanto el inglés como el español.',
      'Inventa una segunda carta de mejora. Agrega una línea a la lista upgrades en levelUp, como { label: words.myCard, apply: () => { this.stats.damage += 2; } }. Agrega myCard a TEXT en los dos idiomas. Los valores que puedes cambiar son speed, fireDelay (menos es más rápido), damage, health y maxHealth. En cada subida de nivel solo salen 3 cartas al azar, así que quizá necesites varios niveles para ver la tuya.',
    ],
  },

  stretch: {
    en: [
      'Save the best wave you reached, not just the best score. Hint: in endGame, use Kit.Storage.get(\'bestWave\', 0) and Kit.Storage.set(\'bestWave\', this.wave), then show it on the title screen with another this.add.text and a new word in TEXT.',
      'Add a third scene, a "How to play" screen. Hint: copy the shape of TitleScene, give it a new name in super(\'HowTo\'), put it above the line that starts the game, and add it to the scene: list. The first scene in the list runs first. Use this.scene.start(\'HowTo\') where the title now starts \'Main\'.',
      'Make the hero on the title screen bob up and down. Hint: store the image in a variable (const heroImage = this.add.image(...)) and use this.tweens.add with yoyo: true and repeat: -1, like the blinking start text.',
    ],
    es: [
      'Guarda la mejor oleada que alcanzaste, no solo el mejor puntaje. Pista: en endGame, usa Kit.Storage.get(\'bestWave\', 0) y Kit.Storage.set(\'bestWave\', this.wave), y muéstrala en la pantalla de título con otro this.add.text y una palabra nueva en TEXT.',
      'Añade una tercera escena, una pantalla de "Cómo jugar". Pista: copia la forma de TitleScene, dale un nombre nuevo en super(\'HowTo\'), ponla arriba de la línea que inicia el juego y agrégala a la lista scene:. La primera escena de la lista se ejecuta primero. Usa this.scene.start(\'HowTo\') donde el título ahora inicia \'Main\'.',
      'Haz que el héroe de la pantalla de título suba y baje. Pista: guarda la imagen en una variable (const heroImage = this.add.image(...)) y usa this.tweens.add con yoyo: true y repeat: -1, como el texto de inicio que parpadea.',
    ],
  },

  sections: [
    {
      title: { en: 'Look back at what you built', es: 'Mira atrás lo que construiste' },
      items: {
        en: [
          'In week 1 you had an empty screen. Now your game has a hero, glitches, auto-aim, waves, upgrades, sound, a boss and a title screen. You wrote that.',
          'Talk with a partner: What is one line of code you understand now that confused you in week 1?',
          'Which bug took you the longest to find? How did you finally find it? Finding bugs is a real skill and you practiced it.',
          'What would you add next if you had one more week?',
        ],
        es: [
          'En la semana 1 tenías una pantalla vacía. Ahora tu juego tiene un héroe, glitches, auto-apuntado, oleadas, mejoras, sonido, un jefe y una pantalla de título. Tú lo escribiste.',
          'Conversa con un compañero: ¿Qué línea de código entiendes ahora que te confundía en la semana 1?',
          '¿Qué error te tomó más tiempo encontrar? ¿Cómo lo encontraste al fin? Encontrar errores es una habilidad real y la practicaste.',
          '¿Qué agregarías después si tuvieras una semana más?',
        ],
      },
    },
    {
      title: { en: 'Keep learning', es: 'Sigue aprendiendo' },
      items: {
        en: [
          'The Phaser website (phaser.io) has an Examples page full of small games and tricks. Most ideas work the same way here, though a few names may be a little different.',
          'Your browser has built-in developer tools. Press F12 (on a Chromebook, Ctrl+Shift+J) and open the Console to see messages and errors from any web page.',
          'Press Save file to get your game as one web page. Open it with a text editor (Notepad, TextEdit or any free code editor) and you can edit it without the playground. Open it in a browser to play.',
          'Remix a friend\'s game from a share link. Then explain to them what you changed.',
        ],
        es: [
          'El sitio de Phaser (phaser.io) tiene una página de Ejemplos llena de juegos pequeños y trucos. La mayoría de las ideas funcionan igual aquí, aunque algunos nombres pueden ser un poco distintos.',
          'Tu navegador tiene herramientas para desarrolladores. Presiona F12 (en una Chromebook, Ctrl+Shift+J) y abre la Consola para ver mensajes y errores de cualquier página web.',
          'Presiona Guardar archivo para tener tu juego como una sola página web. Ábrela con un editor de texto (Bloc de notas, TextEdit o cualquier editor de código gratis) y podrás editarla sin el taller. Ábrela en un navegador para jugar.',
          'Haz un remix del juego de un amigo desde un enlace compartido. Luego explícale qué cambiaste.',
        ],
      },
    },
    {
      title: { en: 'Where is my best score saved?', es: '¿Dónde se guarda mi mejor puntaje?' },
      items: {
        en: [
          'Your best score is saved in the browser, on this device only. It does not go to the internet and it does not follow you to another computer.',
          'If someone clears the browser data (cookies and site data), or a shared device is wiped, your best score is erased. That is normal, not a bug.',
          'A share link or saved file carries your game code, but not your best score. Whoever opens it starts at zero.',
        ],
        es: [
          'Tu mejor puntaje se guarda en el navegador, solo en este dispositivo. No va a internet y no te sigue a otra computadora.',
          'Si alguien borra los datos del navegador (cookies y datos de sitios), o si un dispositivo compartido se reinicia de fábrica, tu mejor puntaje se borra. Es normal, no es un error.',
          'Un enlace para compartir o un archivo guardado lleva el código de tu juego, pero no tu mejor puntaje. Quien lo abra empieza en cero.',
        ],
      },
    },
  ],

  debugTip: {
    en: 'No title screen when you press Run? The scene: list near the bottom must start with TitleScene, and the TitleScene class must be above the line that starts the game. Best score always zero? The key must be spelled exactly the same in get and set: \'highScore\' with a capital S. A typo makes a new empty box, so the value is never found. Also, the best score only saves when the game ends.',
    es: '¿No aparece la pantalla de título al presionar Ejecutar? La lista scene: cerca del final debe empezar con TitleScene, y la clase TitleScene debe estar arriba de la línea que inicia el juego. ¿El mejor puntaje siempre es cero? La clave debe escribirse exactamente igual en get y en set: \'highScore\' con S mayúscula. Un error de escritura crea una caja nueva vacía y el valor nunca se encuentra. Además, el mejor puntaje solo se guarda cuando termina la partida.',
  },

  facilitator: {
    en: {
      before: [
        'This is the last week of the course and it is optional. Students who skipped week 7 can pick "Week 8 start" in the week picker. It already has the boss in place, so they are not behind.',
        'Test on one student device: play to game over, reload with Run, and confirm the best score appears on the title screen.',
        'Plan the showcase: a gallery walk works well. Decide if students show games on their own devices or with share links. Place chairs or desks in stations, with one game per station.',
        'For tablet-only or absent students: the Tweak tab covers colors and difficulty, "Catch up" loads the finished week, and partners can share a keyboard. Their game is a full game and deserves a place in the showcase.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: show the title screen and the best score on the projector. Ask: "What is the first thing a player sees? Why does that matter?"' },
        { min: '5–15', text: 'Steps 1–2: the new words and the title screen. Explain scenes with a play: each scene is one act, with a curtain between them.' },
        { min: '15–25', text: 'Steps 3–4: the saved best score and the new upgrade. Have students lose on purpose (heroHealth 1) to test the best score.' },
        { min: '25–45', text: 'Make it yours: remix. Art, words, colors, difficulty, a new upgrade. Aim for each student to be proud of one thing they can show.' },
        { min: '45–55', text: 'Look back: run the "Look back" and "Keep learning" boxes as a circle share. Everyone says one thing they learned and one thing they want to do next.' },
        { min: '55–60', text: 'Showcase: quick gallery walk or lightning demos. Each student shares the title of their game and one thing they changed. Applause.' },
      ],
      talkingPoints: [
        'A scene is a screen. Real games have lots: menus, levels, shops, credits. Today we added one and the game started from it.',
        'Storage is a labeled drawer. The key (\'highScore\') is the label on the drawer. Kit.Storage.set puts something in, Kit.Storage.get takes it out, and the second number in get (0) is what you get if the drawer is empty.',
        'Building things as lists pays off. The upgrades are a list of cards, so one new line gives you a new upgrade. The same idea is how big games add hundreds of items.',
        'Close with the journey: they began week 1 unable to move a hero and now they can say "my game". Many professional programmers started the same way, by changing a number and seeing what happens.',
      ],
      pitfalls: [
        'Privacy: a share link contains the game code, and anyone with the link can play it and open a copy. Remind students not to put their full name, school, address, photos or anything private in the code or text. Do not post student links publicly without families\' permission. There are no accounts and nothing is stored on a server.',
        'Saved files and links do not include the best score. A saved game file (Save file) is a single web page. It can be played offline and shared on a school drive, USB stick or email, if your school allows downloads. If downloads are blocked, use share links.',
        'Best score confusion on shared devices: it lives in the browser on that device. A shared Chromebook that is wiped at logout loses scores, and students on the same login may see each other\'s best. Both are normal, not bugs.',
        'Typing \'highscore\' in one place and \'highScore\' in the other. Two different keys, and the best score never shows up.',
        'Adding a new upgrade card and forgetting to add the word to TEXT in both languages. The card will show blank or wrong text.',
      ],
      assess: [
        'Can the student explain in their own words what a scene is and where the game switches from the title scene to the main scene?',
        'Can they explain why the best score is still there after reloading, and name one thing that would erase it?',
        'Did they make at least three personal changes (art, colors, words, difficulty, an upgrade) and can they share what they chose and why?',
      ],
    },
    es: {
      before: [
        'Esta es la última semana del curso y es opcional. Los estudiantes que se saltaron la semana 7 pueden elegir "Inicio de la semana 8" en el selector de semanas. Ya tiene al jefe en su lugar, así que no van atrasados.',
        'Prueba en un dispositivo de los estudiantes: juega hasta el fin del juego, recarga con Ejecutar y confirma que el mejor puntaje aparece en la pantalla de título.',
        'Planea la muestra: un recorrido tipo galería funciona muy bien. Decide si los estudiantes muestran sus juegos en sus propios dispositivos o con enlaces para compartir. Organiza el salón en estaciones, con un juego por estación.',
        'Para estudiantes con solo una tableta o que faltaron: la pestaña Ajustes cubre colores y dificultad, "Ponerme al día" carga la semana terminada y los compañeros pueden compartir un teclado. Su juego es un juego completo y merece un lugar en la muestra.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: muestra la pantalla de título y el mejor puntaje en el proyector. Pregunta: "¿Qué es lo primero que ve un jugador? ¿Por qué importa?"' },
        { min: '5–15', text: 'Pasos 1–2: las palabras nuevas y la pantalla de título. Explica las escenas con una obra de teatro: cada escena es un acto, con un telón entre ellos.' },
        { min: '15–25', text: 'Pasos 3–4: el mejor puntaje guardado y la mejora nueva. Pide que pierdan a propósito (heroHealth en 1) para probar el mejor puntaje.' },
        { min: '25–45', text: 'Hazlo tuyo: remix. Arte, palabras, colores, dificultad, una mejora nueva. La meta es que cada estudiante se sienta orgulloso de algo que pueda mostrar.' },
        { min: '45–55', text: 'Mirar atrás: usa los cuadros "Mira atrás" y "Sigue aprendiendo" en un círculo de conversación. Cada quien dice una cosa que aprendió y una cosa que quiere hacer después.' },
        { min: '55–60', text: 'Muestra: recorrido rápido tipo galería o demos relámpago. Cada estudiante comparte el título de su juego y una cosa que cambió. ¡Aplausos!' },
      ],
      talkingPoints: [
        'Una escena es una pantalla. Los juegos reales tienen muchas: menús, niveles, tiendas, créditos. Hoy agregamos una y el juego empezó desde ella.',
        'El almacenamiento es un cajón con etiqueta. La clave (\'highScore\') es la etiqueta del cajón. Kit.Storage.set mete algo, Kit.Storage.get lo saca, y el segundo número en get (0) es lo que obtienes si el cajón está vacío.',
        'Construir cosas como listas vale la pena. Las mejoras son una lista de cartas, así que una línea nueva da una mejora nueva. Es la misma idea con la que los juegos grandes agregan cientos de objetos.',
        'Cierra con el recorrido: en la semana 1 empezaron sin poder mover a un héroe y ahora pueden decir "mi juego". Muchos programadores profesionales empezaron igual, cambiando un número y viendo qué pasa.',
      ],
      pitfalls: [
        'Privacidad: un enlace para compartir contiene el código del juego, y cualquiera con el enlace puede jugarlo y abrir una copia. Recuerda a los estudiantes que no pongan su nombre completo, escuela, dirección, fotos ni nada privado en el código o el texto. No publiques enlaces de estudiantes sin permiso de las familias. No hay cuentas y no se guarda nada en un servidor.',
        'Los archivos guardados y los enlaces no incluyen el mejor puntaje. Un archivo de juego guardado (Guardar archivo) es una sola página web. Se puede jugar sin conexión y compartir en una unidad escolar, una memoria USB o por correo, si tu escuela permite descargas. Si las descargas están bloqueadas, usa enlaces.',
        'Confusión con el mejor puntaje en dispositivos compartidos: vive en el navegador de ese dispositivo. Una Chromebook compartida que se limpia al cerrar sesión pierde los puntajes, y estudiantes con la misma sesión pueden ver el récord del otro. Ambas cosas son normales, no son errores.',
        'Escribir \'highscore\' en un lugar y \'highScore\' en el otro. Son dos claves distintas, y el mejor puntaje nunca aparece.',
        'Agregar una carta de mejora y olvidar agregar la palabra en TEXT en los dos idiomas. La carta mostrará un texto vacío o incorrecto.',
      ],
      assess: [
        '¿Puede el estudiante explicar con sus palabras qué es una escena y dónde el juego pasa de la escena de título a la escena principal?',
        '¿Puede explicar por qué el mejor puntaje sigue ahí después de recargar, y nombrar una cosa que lo borraría?',
        '¿Hizo al menos tres cambios personales (arte, colores, palabras, dificultad, una mejora) y puede compartir qué eligió y por qué?',
      ],
    },
  },
};
