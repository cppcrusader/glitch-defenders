// Week 6 — Ship it / ¡Publícalo!
// No new code this week: students balance, debug, publish and playtest the
// game they built in weeks 1-5. Prose sections follow the shape of week-1.mjs.

export default {
  n: 6,
  dlc: false,
  minutes: 60,
  title: { en: 'Ship it', es: '¡Publícalo!' },
  tagline: {
    en: 'Balance it, fix it, share it and watch your friends play.',
    es: 'Equilíbralo, arréglalo, compártelo y mira jugar a tus amigos.',
  },

  hook: {
    en: `Your game is finished. But is it GOOD? The only way to find out is to watch a real person play it. Today you become a game designer: you will tune your game until it is hard but fair, break a partner's game on purpose and fix it, learn how to share a game safely, and then run a playtest showcase where your classmates play your game and tell you what they think. No new code today. Just make it great.`,
    es: `Tu juego está terminado. Pero ¿es BUENO? La única forma de saberlo es ver jugar a una persona de verdad. Hoy te conviertes en diseñador de juegos: vas a ajustar tu juego hasta que sea difícil pero justo, vas a romper a propósito el juego de tu compañero y lo vas a arreglar, vas a aprender a compartir un juego de forma segura y vas a hacer una muestra de pruebas donde tus compañeros juegan tu juego y te dicen qué piensan. Hoy no hay código nuevo. Solo hay que hacerlo genial.`,
  },

  goals: {
    en: [
      'Balance the game: change ONE number at a time, test it, and write down what happened.',
      'Find and fix a bug by reading the red error bar.',
      'Share a game with a link or a saved file, and explain what is (and is not) inside a link.',
      'Give and receive kind, useful feedback using "I like... / I wish... / What if...".',
    ],
    es: [
      'Equilibrar el juego: cambiar UN número a la vez, probarlo y anotar qué pasó.',
      'Encontrar y arreglar un error leyendo la barra roja de errores.',
      'Compartir un juego con un enlace o un archivo guardado, y explicar qué hay (y qué no hay) dentro de un enlace.',
      'Dar y recibir comentarios amables y útiles con "Me gusta... / Ojalá... / ¿Y si...?".',
    ],
  },

  vocab: [
    { term: 'playtest', es: 'prueba de juego', en_def: 'Watching someone play your game to learn what works and what does not.', es_def: 'Ver a alguien jugar tu juego para saber qué funciona y qué no.' },
    { term: 'balance', es: 'equilibrio', en_def: 'Setting the numbers so a game is hard but fair: not too easy, not impossible.', es_def: 'Ajustar los números para que un juego sea difícil pero justo: ni muy fácil ni imposible.' },
    { term: 'bug', es: 'error (bug)', en_def: 'A mistake in code that makes a program do something you did not mean.', es_def: 'Un error en el código que hace que el programa haga algo que no querías.' },
    { term: 'feedback', es: 'comentarios', en_def: 'Helpful words from other people about your work, so you can make it better.', es_def: 'Palabras útiles de otras personas sobre tu trabajo, para que puedas mejorarlo.' },
    { term: 'publish', es: 'publicar', en_def: 'To make your work available so other people can use it.', es_def: 'Hacer que tu trabajo esté disponible para que otras personas lo usen.' },
  ],

  steps: [],

  tweaks: {
    en: [
      'Make the game EASIER for a younger student: raise heroHealth to 8 and lower glitchSpeed to 45. Play it. Is it too easy now?',
      'Make it a CHALLENGE for an expert: lower heroHealth to 2 and spawnDelay to 600. Can anyone reach Wave 3?',
      'Change fireDelay to 200, then to 900. Which one feels like a different game? Why?',
      'Change killsPerLevel to 3, then to 15. How often do you want upgrades? Open the Tweak tab and use the sliders to find a number you love.',
    ],
    es: [
      'Haz el juego MÁS FÁCIL para un estudiante menor: sube heroHealth a 8 y baja glitchSpeed a 45. Juégalo. ¿Ahora es demasiado fácil?',
      'Hazlo un DESAFÍO para un experto: baja heroHealth a 2 y spawnDelay a 600. ¿Alguien llega a la Oleada 3?',
      'Cambia fireDelay a 200 y luego a 900. ¿Cuál se siente como otro juego? ¿Por qué?',
      'Cambia killsPerLevel a 3 y luego a 15. ¿Cada cuánto quieres mejoras? Abre la pestaña Ajustes y usa los controles para encontrar un número que te encante.',
    ],
  },

  makeItYours: {
    en: [
      'Give your game a final polish: change the words in TEXT (the hint, GLITCHED!, the upgrade names) so the game sounds like you. Keep it friendly and free of personal information.',
      'Finish your art and colors: HERO_ART, GLITCH_ART, heroColor, glitchColor, bgColor. Ask a classmate: "Can you tell the hero from the glitches in one second?"',
      'Pick your difficulty on purpose. Decide who your game is for (a beginner, a friend, an expert) and tune the numbers for that player.',
    ],
    es: [
      'Dale un pulido final a tu juego: cambia las palabras de TEXT (la pista, ¡GLITCHEADO!, los nombres de las mejoras) para que el juego suene como tú. Que sean palabras amables y sin información personal.',
      'Termina tu arte y tus colores: HERO_ART, GLITCH_ART, heroColor, glitchColor, bgColor. Pregunta a un compañero: "¿Puedes distinguir al héroe de los glitches en un segundo?"',
      'Elige tu dificultad a propósito. Decide para quién es tu juego (un principiante, un amigo, un experto) y ajusta los números para ese jugador.',
    ],
  },

  stretch: {
    en: [
      'Open your game in a professional code editor. Press Share, then "Download code (.js)". Go to vscode.dev (VS Code for the Web) in Chrome or Edge, choose File > Open File and pick the file you downloaded: your own code is there! It may not work if your school blocks the site, and it does not work in every browser. That is OK. Skip it if it fails.',
      'Make two versions of your game, an easy one and a hard one. Change the numbers, press Save file, and rename the file (for example, easy.html). Do it again for the hard one. Then ask a friend to try both.',
      'Write a "How to play" card for your game on paper: the controls, the goal and one tip. Could a new player use it without asking you anything?',
    ],
    es: [
      'Abre tu juego en un editor de código profesional. Presiona Compartir y luego "Descargar código (.js)". Entra a vscode.dev (VS Code para la Web) en Chrome o Edge, elige File > Open File y escoge el archivo que descargaste: ¡ahí está tu propio código! Puede que no funcione si tu escuela bloquea el sitio, y no funciona en todos los navegadores. Está bien. Sáltalo si falla.',
      'Haz dos versiones de tu juego, una fácil y una difícil. Cambia los números, presiona Guardar archivo y cambia el nombre del archivo (por ejemplo, facil.html). Repite con la versión difícil. Luego pide a un amigo que pruebe las dos.',
      'Escribe en papel una tarjeta de "Cómo jugar" para tu juego: los controles, la meta y un consejo. ¿Podría un jugador nuevo usarla sin preguntarte nada?',
    ],
  },

  debugTip: {
    en: `Press Run and see a red bar under the game? That is not a failure, it is a clue. Read it like a sentence: "Oops! Line 135: ..." tells you WHERE (the line number) and the rest tells you WHAT is wrong. Click the bar and the editor jumps to that line and highlights it. Fix it, then press Run again. If the game runs but acts strangely and there is NO red bar, the code is legal but does something you did not mean. Then you hunt with your eyes: what did you change last?`,
    es: `¿Presionaste Ejecutar y apareció una barra roja debajo del juego? No es un fracaso, es una pista. Léela como una oración: "¡Ups! Línea 135: ..." te dice DÓNDE (el número de línea) y el resto te dice QUÉ está mal. Haz clic en la barra y el editor salta a esa línea y la resalta. Arréglala y presiona Ejecutar otra vez. Si el juego corre pero actúa raro y NO hay barra roja, el código es válido pero hace algo que no querías. Entonces busca con los ojos: ¿qué cambiaste al final?`,
  },

  sections: [
    {
      title: { en: '1. Balance it: playtest and tune', es: '1. Equilíbralo: prueba y ajusta' },
      items: {
        en: [
          'Balance means "hard but fair". A good game makes you lose and think: "I can do better next time!" If nobody can lose, it is boring. If nobody can win, it is frustrating.',
          'Draw a table in your notebook with five columns: Setting | Was | Now | What happened | Better? (yes / no / same).',
          'STEP 1: Play your game once as it is. Write your Score and the Wave you reached. Write one word for how it felt: too easy, too hard or just right.',
          'STEP 2: Pick ONE setting from SETTINGS. Good ones to try: heroHealth (more hearts), fireDelay (LOWER is faster shooting), spawnDelay (LOWER means more glitches), glitchSpeed (higher is harder to escape), glitchHealth, killsPerLevel (lower means upgrades come sooner).',
          'STEP 3: Change that ONE number. Use the Tweak tab sliders, or type in the Code tab and press Run. The game restarts with your change. Write the old and new number in your table.',
          'STEP 4: Play again. Write the score, the wave, and what you noticed. Then decide: better, worse or the same? Keep the change or put the old number back.',
          'Why only ONE number? If you change three things at once and the game gets better, you will not know which change did it. Scientists do the same: one change, one test.',
          'The game has some luck in it (random glitch speeds and random upgrades), so play at least twice before you decide.',
          'Waves arrive every 20 seconds, so Wave 3 means you survived about 40 seconds. Use that as a measuring stick when you compare tests.',
          'Goal for your final version: a new player should be able to survive a little while, and an experienced player should still feel challenged. Ask a partner to test it for you, because your own game always feels easier to you!',
          'Do you only have a tablet or no keyboard? You can do this whole activity with the Tweak tab sliders and a pair of fingers. No typing needed.',
        ],
        es: [
          'Equilibrio significa "difícil pero justo". Un buen juego te hace perder y pensar: "¡la próxima vez lo hago mejor!" Si nadie puede perder, es aburrido. Si nadie puede ganar, da frustración.',
          'Dibuja en tu cuaderno una tabla con cinco columnas: Ajuste | Antes | Ahora | Qué pasó | ¿Mejor? (sí / no / igual).',
          'PASO 1: Juega tu juego una vez tal como está. Anota tus Puntos y la Oleada a la que llegaste. Escribe una palabra sobre cómo se sintió: muy fácil, muy difícil o justo.',
          'PASO 2: Elige UN ajuste de SETTINGS. Buenos para probar: heroHealth (más corazones), fireDelay (MENOS es disparar más rápido), spawnDelay (MENOS significa más glitches), glitchSpeed (más alto cuesta más escapar), glitchHealth, killsPerLevel (menos significa que las mejoras llegan antes).',
          'PASO 3: Cambia ese UN número. Usa los controles de la pestaña Ajustes, o escribe en la pestaña Código y presiona Ejecutar. El juego se reinicia con tu cambio. Anota el número viejo y el nuevo en tu tabla.',
          'PASO 4: Juega otra vez. Anota los puntos, la oleada y lo que notaste. Luego decide: ¿mejor, peor o igual? Quédate con el cambio o vuelve a poner el número anterior.',
          '¿Por qué solo UN número? Si cambias tres cosas a la vez y el juego mejora, no sabrás cuál cambio lo logró. Los científicos hacen lo mismo: un cambio, una prueba.',
          'El juego tiene algo de suerte (velocidades de glitch y mejoras al azar), así que juega por lo menos dos veces antes de decidir.',
          'Las oleadas llegan cada 20 segundos, así que la Oleada 3 significa que sobreviviste unos 40 segundos. Úsalo como regla para comparar tus pruebas.',
          'Meta para tu versión final: un jugador nuevo debe poder sobrevivir un rato, y un jugador con experiencia debe seguir sintiendo el desafío. Pide a un compañero que lo pruebe por ti, ¡porque tu propio juego siempre te parece más fácil!',
          '¿Solo tienes una tableta o no tienes teclado? Puedes hacer toda esta actividad con los controles de la pestaña Ajustes y los dedos. No hace falta escribir.',
        ],
      },
    },
    {
      title: { en: '2. Bug hunt: break it, then fix it', es: '2. Cacería de errores: rómpelo y arréglalo' },
      items: {
        en: [
          'A bug is a mistake in code. Real programmers spend a lot of time finding bugs, and the red error bar is their best friend. Today you plant a bug for your partner to find. This is a game: one person is the Saboteur and the other is the Detective.',
          'SAFE SETUP: Do the bug hunt in a different saved slot so your balanced game stays safe. In the week menu at the top choose "Free play: the finished game". Press Reset there to get a clean copy. When you finish, switch back to "Week 6: Ship it" and your tuned game is waiting for you.',
          'RULES: Saboteur, the Detective looks away. Change only ONE thing, from the list below, then press Run. The Detective turns back, reads the red bar and fixes the bug. Then swap jobs. If you get stuck, Reset gives you a fresh copy.',
          'How to read the bar: "Oops! Line 135: Uncaught ReferenceError: SETTING is not defined". Oops is just a greeting. Line 135 is where to look. The rest says what is wrong. Click the bar and the editor jumps to the line and shades it. The wording may be a little different on different browsers, but the line number will match. Line numbers in your game might be a bit different from this page if you added lines.',
          'BUG 1: a misspelled name. In create(), find the line speed: SETTINGS.heroSpeed, (near line 135) and delete the final S, so it reads SETTING.heroSpeed. Press Run. The game stays frozen on the floor and the bar says the name "SETTING is not defined" at that line. The computer has never heard of SETTING. The fix is to put the S back.',
          'BUG 2: a missing bracket. Find this.hero.setDepth(5); (near line 131) and delete the closing parenthesis ) so it reads this.hero.setDepth(5;. Press Run. The screen stays black and the bar says something like "missing ) after argument list" (some browsers say "Unexpected token") on or right next to that line. When code has a grammar mistake the whole game cannot start. The fix is to put the ) back.',
          'BUG 3: wrong capital letter. In update(), find this.hero.setVelocity( (near line 203) and change the V to a small v: this.hero.setvelocity(. Press Run. The game looks fine at first but the hero will not move, and the bar says "this.hero.setvelocity is not a function". JavaScript cares about capital letters. The fix is to make the v a capital V again.',
          'BUG 4: a missing quote. Find this.physics.add.sprite(W / 2, H / 2, \'hero\'); (near line 128) and delete the closing quote after hero, so it reads \'hero);. Press Run. The screen stays black and the bar says "Invalid or unexpected token". The computer thinks the word never ends. The fix is to put the quote back.',
          'BONUS, a sneaky bug with NO red bar: near line 357 find if (this.stats.health <= 0) and change <= to <. Press Run and play. When your hearts reach zero, nothing happens. You can survive until one more glitch hits you. The code is legal, so there is no error. Only careful testing finds it. The fix is to put <= back.',
          'After each fix, press Run again. Fixing the code does not re-run the game on its own. The red bar goes away when the new run has no errors.',
          'DETECTIVE TIPS: (1) Read the whole bar out loud. (2) Go to the line number. (3) Look at that line AND the line above it. (4) Ask: spelling? capital letters? a missing ) or quote? (5) Use the A+ button to make text bigger.',
          'Only one tablet or computer between you? That is fine. Pair up and share one device. The Detective can use the error bar and the highlighted line even if the Saboteur does all the typing. And if you only have a touch screen, you can still do the Detective job fully.',
        ],
        es: [
          'Un error (bug) es una equivocación en el código. Los programadores de verdad pasan mucho tiempo buscando errores, y la barra roja es su mejor amiga. Hoy vas a plantar un error para que tu compañero lo encuentre. Es un juego: una persona es el Saboteador y la otra es el Detective.',
          'PREPARACIÓN SEGURA: Haz la cacería de errores en otro espacio guardado para que tu juego equilibrado quede a salvo. En el menú de semanas de arriba elige "Juego libre: el juego terminado". Presiona Reiniciar ahí para tener una copia limpia. Al terminar, vuelve a "Semana 6: ¡Publícalo!" y tu juego ajustado te estará esperando.',
          'REGLAS: Saboteador, el Detective mira hacia otro lado. Cambia solo UNA cosa de la lista de abajo y presiona Ejecutar. El Detective se da vuelta, lee la barra roja y arregla el error. Luego cambian de papel. Si te atascas, Reiniciar te da una copia nueva.',
          'Cómo leer la barra: "¡Ups! Línea 135: Uncaught ReferenceError: SETTING is not defined". "¡Ups!" es solo un saludo. "Línea 135" es dónde mirar. Lo demás dice qué está mal. Haz clic en la barra y el editor salta a la línea y la sombrea. La redacción puede cambiar un poco según el navegador, pero el número de línea coincidirá. Los números de línea de tu juego pueden ser un poco distintos a los de esta página si agregaste líneas.',
          'ERROR 1: un nombre mal escrito. En create(), busca la línea speed: SETTINGS.heroSpeed, (cerca de la línea 135) y borra la última S, para que diga SETTING.heroSpeed. Presiona Ejecutar. El juego se queda congelado en el piso y la barra dice que "SETTING is not defined" en esa línea. La computadora nunca ha oído hablar de SETTING. La solución es volver a poner la S.',
          'ERROR 2: un paréntesis que falta. Busca this.hero.setDepth(5); (cerca de la línea 131) y borra el paréntesis de cierre ) para que diga this.hero.setDepth(5;. Presiona Ejecutar. La pantalla se queda negra y la barra dice algo como "missing ) after argument list" (algunos navegadores dicen "Unexpected token") en esa línea o justo al lado. Cuando el código tiene un error de gramática, el juego entero no puede empezar. La solución es volver a poner el ).',
          'ERROR 3: una mayúscula equivocada. En update(), busca this.hero.setVelocity( (cerca de la línea 203) y cambia la V por una v minúscula: this.hero.setvelocity(. Presiona Ejecutar. Al principio el juego se ve bien, pero el héroe no se mueve, y la barra dice "this.hero.setvelocity is not a function". JavaScript distingue las mayúsculas. La solución es volver a poner la V mayúscula.',
          'ERROR 4: una comilla que falta. Busca this.physics.add.sprite(W / 2, H / 2, \'hero\'); (cerca de la línea 128) y borra la comilla de cierre después de hero, para que diga \'hero);. Presiona Ejecutar. La pantalla se queda negra y la barra dice "Invalid or unexpected token". La computadora cree que la palabra nunca termina. La solución es volver a poner la comilla.',
          'EXTRA, un error tramposo SIN barra roja: cerca de la línea 357 busca if (this.stats.health <= 0) y cambia <= por <. Presiona Ejecutar y juega. Cuando tus corazones llegan a cero, no pasa nada. Puedes sobrevivir hasta que te golpee un glitch más. El código es válido, así que no hay error. Solo probando con cuidado se encuentra. La solución es volver a poner <=.',
          'Después de cada arreglo, presiona Ejecutar otra vez. Arreglar el código no vuelve a correr el juego solo. La barra roja desaparece cuando la nueva ejecución no tiene errores.',
          'CONSEJOS DE DETECTIVE: (1) Lee la barra completa en voz alta. (2) Ve al número de línea. (3) Mira esa línea Y la de arriba. (4) Pregúntate: ¿ortografía? ¿mayúsculas? ¿falta un ) o una comilla? (5) Usa el botón A+ para agrandar el texto.',
          '¿Solo hay una tableta o computadora entre los dos? No hay problema. Formen pareja y compartan un dispositivo. El Detective puede usar la barra de errores y la línea resaltada aunque el Saboteador haga todo el tecleo. Y si solo tienes pantalla táctil, igual puedes hacer el papel de Detective por completo.',
        ],
      },
    },
    {
      title: { en: '3. Share it safely', es: '3. Compártelo de forma segura' },
      items: {
        en: [
          'Publishing means letting other people play your game. There are two ways, and neither one needs an account or a password.',
          'WAY 1, the Share button: Press Share. A box opens with a link. Press Copy link and paste it into a message, or a class page your teacher set up. Anyone who opens it can play your game right away, and the "Edit this game" button lets them open their own copy to change. Your own game is not changed.',
          'WAY 2, the Save file button: This downloads one file called my-glitch-defenders-game.html. It is a complete game (a bit over a megabyte). Double-click it and it runs in a browser, even with no internet. You can send it, put it on a USB stick or keep it as a backup. On a tablet, look for it in your Downloads or Files app.',
          'WHAT IS IN A LINK? The link IS your game, squished into a very long web address. It holds your game code and nothing else: no name, no school, no account. Nothing is stored on a server. That is why the link is so long. If it is too long to paste, the page warns you, and you should use Save file instead.',
          'Because the link holds your code, anyone with the link can read your code and make a copy. So think of a link like a note you hand to a friend: do not post it where strangers can see it, and only share with people your teacher says are OK.',
          'THE SAFETY RULE: never put personal information inside a game. No real names, no last names, no school name, no address, no phone number, no passwords, and no photos or descriptions of real people. If you write words in TEXT, they travel inside the link. A good game title is about the game, not about you!',
          'WHERE IS MY GAME SAVED? Your game is saved automatically in this browser, in a separate slot for each week. It is NOT saved on a server and it is NOT in your account. If you clear the browser data, use a different browser or a different device, or someone else uses a school computer and clears it, your games are gone. Save file is the way to keep a copy that lasts. Make one before you leave today.',
          'IMPORTANT when you open a friend\'s link: the page shows the game in play-only mode. This is safe, nothing of yours changes. But if you press "Edit this game", their code replaces the code in YOUR current week slot. A "Get my game back" button stays at the top until you use it, so you can swap back. Even so, press "Download code (.js)" on your own game before you edit a friend\'s game.',
          'Language: a link does not remember your language. The game speaks the language that the person has selected in the playground menu.',
          'Playing at home on a tablet? A link works there too. Open it and drag your finger to move. If there is no device at home, nothing is lost: all of today\'s work happens in class.',
        ],
        es: [
          'Publicar significa dejar que otras personas jueguen tu juego. Hay dos maneras, y ninguna necesita cuenta ni contraseña.',
          'MANERA 1, el botón Compartir: Presiona Compartir. Se abre una caja con un enlace. Presiona Copiar enlace y pégalo en un mensaje o en una página de la clase que haya preparado tu docente. Cualquiera que lo abra puede jugar tu juego enseguida, y el botón "Editar este juego" le permite abrir su propia copia para cambiarla. Tu propio juego no cambia.',
          'MANERA 2, el botón Guardar archivo: Esto descarga un archivo llamado my-glitch-defenders-game.html. Es un juego completo (pesa un poco más de un megabyte). Haz doble clic y se abre en un navegador, incluso sin internet. Puedes enviarlo, ponerlo en una memoria USB o guardarlo como copia de seguridad. En una tableta, búscalo en Descargas o en la app Archivos.',
          '¿QUÉ HAY EN UN ENLACE? El enlace ES tu juego, apretado dentro de una dirección web larguísima. Tiene el código de tu juego y nada más: ni nombre, ni escuela, ni cuenta. No se guarda nada en un servidor. Por eso el enlace es tan largo. Si es demasiado largo para pegarlo, la página te avisa y debes usar Guardar archivo.',
          'Como el enlace contiene tu código, cualquiera que lo tenga puede leerlo y hacer una copia. Piensa en un enlace como una nota que le das a un amigo: no lo publiques donde lo vean desconocidos y compártelo solo con las personas que tu docente diga que están bien.',
          'LA REGLA DE SEGURIDAD: nunca pongas información personal dentro de un juego. Nada de nombres reales, apellidos, nombre de la escuela, dirección, teléfono, contraseñas, ni fotos o descripciones de personas reales. Si escribes palabras en TEXT, viajan dentro del enlace. ¡Un buen título es sobre el juego, no sobre ti!',
          '¿DÓNDE SE GUARDA MI JUEGO? Tu juego se guarda automáticamente en este navegador, en un espacio aparte para cada semana. NO se guarda en un servidor y NO está en una cuenta. Si borras los datos del navegador, usas otro navegador u otro dispositivo, o alguien borra los datos de una computadora de la escuela, tus juegos desaparecen. Guardar archivo es la forma de conservar una copia que dure. Haz una antes de irte hoy.',
          'IMPORTANTE al abrir el enlace de un amigo: la página muestra el juego en modo solo jugar. Es seguro, nada tuyo cambia. Pero si presionas "Editar este juego", su código reemplaza el código de TU espacio de la semana actual. Un botón "Recuperar mi juego" se queda arriba hasta que lo uses, para que puedas volver. Aun así, presiona "Descargar código (.js)" en tu propio juego antes de editar el juego de un amigo.',
          'Idioma: un enlace no recuerda tu idioma. El juego habla el idioma que la persona tenga elegido en el menú del taller.',
          '¿Juegas en casa con una tableta? El enlace también funciona ahí. Ábrelo y arrastra el dedo para moverte. Si en casa no hay dispositivo, no pierdes nada: todo el trabajo de hoy se hace en clase.',
        ],
      },
    },
    {
      title: { en: '4. Playtest showcase: gallery walk', es: '4. Muestra de pruebas: recorrido de galería' },
      items: {
        en: [
          'A gallery walk is like a museum. Each game stays open on its own screen, and visitors walk around to play. You do not need any links: everyone just walks to the screens. Press Run so your game is ready to play, and save a copy with Save file first, just in case.',
          'EACH VISIT (4 minutes): The visitor plays for 2 minutes. The creator stands behind them, stays silent and WATCHES. Do not say "press this" or "oh, you forgot to..." The point of a playtest is to see what a real new player does without your help. Watch where they smile, where they get stuck, and where they stop playing.',
          'Then the visitor gives feedback for 2 minutes using the three sentence starters. The creator writes the feedback down (or the visitor writes it on a sticky note) and says only "Thank you."',
          'SENTENCE STARTERS: "I like... " (something that works, be specific: I like the sound when a glitch pops). "I wish... " (something that was hard or confusing: I wish the hero were a little faster). "What if... " (an idea: What if the glitches were green in later waves?).',
          'Kind and specific is the rule. Talk about the GAME, never about the person. Say "The glitches were too fast for me", not "You made it bad". Say something true that helps: "I like the colors" is nice, "I like how the pink glitches stand out against the dark floor" is better.',
          'Language support: feedback can be in any language, or can be a drawing or a thumbs up/down with one word. Hold up fingers: 1 = too easy, 3 = just right, 5 = too hard. Starters in Spanish: "Me gusta... / Ojalá... / ¿Y si...?"',
          'Rotate three times so every game has at least three visitors. Then everyone has a few stickies to read.',
          'If you cannot touch the keyboard or have only a tablet, you can fully take part: playing with drag controls, giving feedback and being a creator are all possible. If a student is absent or has no game ready, they can be a Playtester for the whole hour: visit everyone, write feedback, and show their own Catch up game at the end. The Catch up button puts the finished game in their week slot.',
          'LAST STEP: Read your feedback. Circle the one idea you want to try first. Use the playground to try it right away, or write it down as your next step. Real game designers collect feedback, pick ONE thing, change it, and test again. That loop is the whole job.',
        ],
        es: [
          'Un recorrido de galería es como un museo. Cada juego se queda abierto en su propia pantalla y los visitantes caminan para jugar. No necesitas enlaces: todos simplemente caminan hasta las pantallas. Presiona Ejecutar para que tu juego esté listo, y antes guarda una copia con Guardar archivo, por si acaso.',
          'CADA VISITA (4 minutos): El visitante juega 2 minutos. El creador se para detrás, en silencio, y OBSERVA. No digas "presiona esto" ni "ay, se te olvidó...". La idea de una prueba de juego es ver qué hace un jugador nuevo de verdad, sin tu ayuda. Observa dónde sonríe, dónde se atasca y dónde deja de jugar.',
          'Luego el visitante da sus comentarios durante 2 minutos con las tres frases de inicio. El creador los anota (o el visitante los escribe en una nota adhesiva) y solo dice "Gracias".',
          'FRASES DE INICIO: "Me gusta... " (algo que funciona, sé específico: me gusta el sonido cuando explota un glitch). "Ojalá... " (algo difícil o confuso: ojalá el héroe fuera un poco más rápido). "¿Y si...? " (una idea: ¿y si los glitches fueran verdes en las oleadas finales?).',
          'La regla es ser amable y específico. Habla del JUEGO, nunca de la persona. Di "Los glitches eran muy rápidos para mí", no "Lo hiciste mal". Di algo verdadero que ayude: "Me gustan los colores" está bien, "Me gusta cómo se ven los glitches rosados sobre el piso oscuro" es mejor.',
          'Apoyo de idioma: los comentarios pueden ser en cualquier idioma, o un dibujo, o un pulgar arriba o abajo con una palabra. Levanta los dedos: 1 = muy fácil, 3 = justo, 5 = muy difícil. Frases en inglés: "I like... / I wish... / What if..."',
          'Roten tres veces para que cada juego tenga al menos tres visitantes. Así todos tendrán varias notas para leer.',
          'Si no puedes usar el teclado o solo tienes una tableta, puedes participar por completo: jugar con el control de arrastre, dar comentarios y ser creador son cosas posibles. Si un estudiante faltó o no tiene su juego listo, puede ser Probador durante toda la hora: visita a todos, escribe comentarios y al final muestra su propio juego con Ponerme al día. El botón Ponerme al día pone el juego terminado en su espacio de la semana.',
          'ÚLTIMO PASO: Lee tus comentarios. Encierra en un círculo la idea que quieras probar primero. Pruébala enseguida en el taller o anótala como tu próximo paso. Los diseñadores de juegos de verdad reúnen comentarios, eligen UNA cosa, la cambian y vuelven a probar. Ese ciclo es todo el trabajo.',
        ],
      },
    },
  ],

  facilitator: {
    en: {
      before: [
        'Test the whole flow yourself on one student device: open the Week 6 slot, press Run, try Share, Save file, and the Free play slot. Confirm downloads are allowed by your school settings (they sometimes are not).',
        'Print or write on the board: the settings table (Setting | Was | Now | What happened | Better?), the four bugs with their line numbers, and the three feedback sentence starters. Have sticky notes or scrap paper ready.',
        'Know that a student who missed weeks can press Catch up in the Week 6 slot (or just open it, since it starts as the finished game). Their old code is kept and can be restored with the button that appears.',
        'Plan the pairs now. For the bug hunt, one device per pair is enough. For the showcase, put games on screens around the room.',
      ],
      timing: [
        { min: '0–5', text: 'Hook: play the finished game on the projector. Ask "Is it good? How do we know?" Introduce today\'s four jobs: balance, bug hunt, share, showcase.' },
        { min: '5–20', text: 'Balance it: model one full loop (change one number, play, record) on the projector. Then students run the loop at least three times with the table.' },
        { min: '20–32', text: 'Bug hunt: use the Free play slot as the lab. Read the error bar together once, then pairs run Saboteur and Detective. Swap roles after about 5 minutes.' },
        { min: '32–38', text: 'Share it safely: show Share and Save file. Discuss what is in a link and the "no personal information" rule. Everyone presses Save file on their balanced game.' },
        { min: '38–54', text: 'Playtest showcase: gallery walk with three rotations of about 4 minutes (2 minutes play, 2 minutes feedback), plus a minute to move and settle.' },
        { min: '54–60', text: 'Wrap up: everyone reads their feedback and circles ONE idea. Volunteers share a favorite piece of feedback. Celebrate what they built over six weeks.' },
      ],
      talkingPoints: [
        'A game is not finished when the code works. It is finished when real people enjoy it. That is why designers playtest.',
        'Balance is a conversation with numbers: change one, test one. The same rule is how scientists run a fair experiment.',
        'An error message is a helper, not a punishment. Professional programmers see red messages every day. The skill is calmly reading them.',
        'A link is a copy of the code written in a very long address. Sharing code means sharing everything written in it, so keep personal details out.',
        'Good feedback is kind, specific and about the work. Receiving feedback is brave. Say "thank you" and decide later what to use.',
      ],
      pitfalls: [
        'Students change many numbers at once and cannot tell what helped. Ask: "What was the ONE change?" and have them undo all but one.',
        'The bug hunt happens in the student\'s real Week 6 slot and ruins the tuned game. Send them to the Free play slot first. If damage is already done, the Reset button restores the week\'s starting code and the Catch up button can be undone with the restore button.',
        'Opening a friend\'s link and pressing "Edit this game" replaces the current slot. Remind students to download their code first. The "Get my game back" button stays available (one backup per week slot).',
        'Downloads can be blocked on school devices, and Share links can be too long for some chat tools. If Save file does nothing, ask your IT contact or share by walking to screens. Nothing in today\'s lesson requires a link to work.',
        'Error wording differs between browsers (for example "Unexpected token" vs "missing ) after argument list"). Teach students to look for the line number and the key word, not the exact sentence.',
        'Feedback turns unkind or vague ("it is bad"). Stop and model the sentence starters again. Praise specific comments out loud.',
        'The optional vscode.dev step only works in some browsers (Chrome or Edge), and many school filters block it. Do not rely on it, and make it an at-home or extra-time choice.',
      ],
      assess: [
        'Can the student show their settings table with at least three tests, each with ONE change and a result?',
        'Can they read a red error bar, point to the line it names and fix a bug?',
        'Can they explain what a Share link contains and name two things that should never be put in a game?',
        'Did they give at least one specific piece of feedback using the starters, and choose one idea to act on from the feedback they received?',
      ],
    },
    es: {
      before: [
        'Prueba todo el recorrido tú mismo en un dispositivo de los estudiantes: abre el espacio de la Semana 6, presiona Ejecutar, prueba Compartir, Guardar archivo y el espacio de Juego libre. Confirma que la configuración de tu escuela permite descargas (a veces no las permite).',
        'Imprime o escribe en la pizarra: la tabla de ajustes (Ajuste | Antes | Ahora | Qué pasó | ¿Mejor?), los cuatro errores con sus números de línea y las tres frases de inicio para los comentarios. Ten notas adhesivas o papel de reciclaje listos.',
        'Recuerda que un estudiante que faltó a semanas anteriores puede presionar Ponerme al día en el espacio de la Semana 6 (o simplemente abrirlo, porque empieza como el juego terminado). Su código anterior se conserva y se puede recuperar con el botón que aparece.',
        'Planea las parejas con anticipación. Para la cacería de errores basta un dispositivo por pareja. Para la muestra, coloca los juegos en pantallas por todo el salón.',
      ],
      timing: [
        { min: '0–5', text: 'Gancho: juega el juego terminado en el proyector. Pregunta "¿Es bueno? ¿Cómo lo sabemos?" Presenta los cuatro trabajos de hoy: equilibrar, cazar errores, compartir y la muestra.' },
        { min: '5–20', text: 'Equilíbralo: modela un ciclo completo (cambia un número, juega, anota) en el proyector. Luego los estudiantes repiten el ciclo al menos tres veces con la tabla.' },
        { min: '20–32', text: 'Cacería de errores: usa el espacio de Juego libre como laboratorio. Lean la barra de errores juntos una vez y luego las parejas hacen de Saboteador y Detective. Cambian de papel después de unos 5 minutos.' },
        { min: '32–38', text: 'Compártelo de forma segura: muestra Compartir y Guardar archivo. Conversen sobre qué hay en un enlace y la regla de "nada de información personal". Todos presionan Guardar archivo en su juego equilibrado.' },
        { min: '38–54', text: 'Muestra de pruebas: recorrido de galería con tres rotaciones de unos 4 minutos (2 de juego, 2 de comentarios), más un minuto para moverse y acomodarse.' },
        { min: '54–60', text: 'Cierre: todos leen sus comentarios y encierran UNA idea. Voluntarios comparten un comentario favorito. Celebren lo que construyeron en seis semanas.' },
      ],
      talkingPoints: [
        'Un juego no está terminado cuando el código funciona. Está terminado cuando a personas reales les gusta. Por eso los diseñadores hacen pruebas de juego.',
        'Equilibrar es una conversación con los números: cambia uno, prueba uno. Es la misma regla con la que los científicos hacen un experimento justo.',
        'Un mensaje de error es un ayudante, no un castigo. Los programadores profesionales ven mensajes rojos todos los días. La habilidad está en leerlos con calma.',
        'Un enlace es una copia del código escrita en una dirección larguísima. Compartir código es compartir todo lo que está escrito en él, así que mantén fuera los datos personales.',
        'Un buen comentario es amable, específico y sobre el trabajo. Recibir comentarios es de valientes. Di "gracias" y decide después qué usar.',
      ],
      pitfalls: [
        'Los estudiantes cambian muchos números a la vez y no saben qué ayudó. Pregunta: "¿Cuál fue el ÚNICO cambio?" y haz que deshagan todos menos uno.',
        'La cacería de errores se hace en el espacio real de la Semana 6 del estudiante y arruina su juego ajustado. Mándalos primero al espacio de Juego libre. Si el daño ya está hecho, el botón Reiniciar restaura el código de inicio de la semana, y el botón Ponerme al día se puede deshacer con el botón de recuperar.',
        'Abrir el enlace de un amigo y presionar "Editar este juego" reemplaza el espacio actual. Recuerda a los estudiantes descargar su código antes. El botón "Recuperar mi juego" sigue disponible (una copia de respaldo por semana).',
        'En los dispositivos de la escuela las descargas pueden estar bloqueadas, y los enlaces de Compartir pueden ser demasiado largos para algunas herramientas de chat. Si Guardar archivo no hace nada, consulta a tu contacto de TI o compartan caminando hasta las pantallas. Nada de la lección de hoy depende de que un enlace funcione.',
        'La redacción de los errores cambia según el navegador (por ejemplo "Unexpected token" frente a "missing ) after argument list"). Enseña a buscar el número de línea y la palabra clave, no la oración exacta.',
        'Los comentarios se vuelven poco amables o vagos ("está feo"). Detente y vuelve a modelar las frases de inicio. Elogia en voz alta los comentarios específicos.',
        'El paso opcional de vscode.dev solo funciona en algunos navegadores (Chrome o Edge) y muchos filtros escolares lo bloquean. No dependas de él: déjalo como opción para la casa o para el tiempo extra.',
      ],
      assess: [
        '¿Puede el estudiante mostrar su tabla de ajustes con al menos tres pruebas, cada una con UN cambio y un resultado?',
        '¿Puede leer una barra roja de errores, señalar la línea que nombra y arreglar un error?',
        '¿Puede explicar qué contiene un enlace de Compartir y nombrar dos cosas que nunca se deben poner en un juego?',
        '¿Dio al menos un comentario específico con las frases de inicio y eligió una idea para trabajar a partir de los comentarios que recibió?',
      ],
    },
  },
};
