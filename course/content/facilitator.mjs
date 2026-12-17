// Course-level facilitator guide content (the per-week parts come from each week's `facilitator` field).
// Bullets start with "- ".

export default {
  title: { en: 'Facilitator guide', es: 'Guía del docente' },
  tagline: {
    en: 'Everything you need to run Glitch Defenders, even if you have never written a line of code.',
    es: 'Todo lo que necesitas para dar Glitch Defenders, aunque nunca hayas escrito una línea de código.',
  },
  weeksTitle: { en: 'Week by week', es: 'Semana por semana' },

  sections: [
    {
      id: 'overview',
      title: { en: 'What this course is', es: 'Qué es este curso' },
      body: {
        en: [
          'Students build a complete arena-survival game with real JavaScript and a professional 2D game engine (Phaser 4). A tiny robot fights waves of swarming "glitches" with an auto-aiming blaster. Along the way students meet the same ideas professional programmers use: variables, loops, functions, lists, timers and debugging.',
          'There is **no block coding**. Students type real code, but never start from a blank page: each week begins from a working game and adds one idea.',
          'The course is **six weeks** for the main game plus **two optional bonus weeks** (a boss battle, then a title screen with a saved high score). Each session is about 60 minutes. It works as a weekly class, an after-school club, or independent work at home.',
          'You do not need to be a programmer. You need to be curious, willing to say "let\'s find out together", and ready to read the red error message with students. Every week has timing, talking points, common problems and what to look for.',
        ],
        es: [
          'Los estudiantes construyen un juego completo de supervivencia en una arena con JavaScript real y un motor profesional de juegos 2D (Phaser 4). Un robot diminuto lucha contra oleadas de "glitches" con un blaster que apunta solo. En el camino conocen las mismas ideas que usan los programadores profesionales: variables, bucles, funciones, listas, temporizadores y depuración.',
          'Aquí **no hay programación por bloques**. Los estudiantes escriben código real, pero nunca empiezan con la página en blanco: cada semana parte de un juego que funciona y suma una idea.',
          'El curso dura **seis semanas** para el juego principal más **dos semanas extra opcionales** (una batalla contra un jefe y luego una pantalla de título con un récord guardado). Cada sesión dura unos 60 minutos. Sirve como clase semanal, club extraescolar o trabajo independiente en casa.',
          'No necesitas ser programador. Necesitas curiosidad, estar dispuesto a decir "vamos a averiguarlo juntos" y leer el mensaje rojo de error con los estudiantes. Cada semana trae tiempos, ideas para explicar, problemas comunes y qué observar.',
        ],
      },
    },
    {
      id: 'needs',
      title: { en: 'What you need', es: 'Qué necesitas' },
      body: {
        en: [
          '- **Devices:** a laptop, Chromebook or tablet with a modern browser (Chrome, Edge, Firefox or Safari). A real keyboard makes typing code much easier. Tablets work for playing, testing and the Tweak tab.',
          '- **No accounts, no installs, nothing to buy.** The playground is a plain web page.',
          '- **A web connection the first time.** If your school filter blocks the page, ask IT to allow the course address, or use the **portable version**: a folder you open from a USB drive, a shared drive or a download. It runs from `index.html` with no internet at all.',
          '- **Headphones are optional.** The game makes small synthesized sounds. Browsers only allow sound after the first click or key press, so a silent start is normal.',
          '- **A projector or shared screen** for the hook and the slides. Each week has a slide deck.',
        ],
        es: [
          '- **Dispositivos:** una laptop, Chromebook o tableta con un navegador moderno (Chrome, Edge, Firefox o Safari). Con un teclado real escribir código es mucho más fácil. Las tabletas sirven para jugar, probar y usar la pestaña Ajustes.',
          '- **Sin cuentas, sin instalar nada, sin comprar nada.** El taller es una página web común.',
          '- **Conexión a internet la primera vez.** Si el filtro de la escuela bloquea la página, pide a TI que permita la dirección del curso, o usa la **versión portátil**: una carpeta que se abre desde una memoria USB, una unidad compartida o una descarga. Funciona desde `index.html` sin internet.',
          '- **Los audífonos son opcionales.** El juego hace sonidos sintetizados pequeños. Los navegadores solo permiten sonido después del primer clic o tecla, así que empezar en silencio es normal.',
          '- **Un proyector o pantalla compartida** para el gancho y las diapositivas. Cada semana tiene su presentación.',
        ],
      },
    },
    {
      id: 'before',
      title: { en: 'Before the first session', es: 'Antes de la primera sesión' },
      body: {
        en: [
          '- Open the playground on one student device and press **Run**. You should see a dark floor with a small robot. If you see a red message instead, read it aloud: that is the first debugging lesson.',
          '- Test the page on the actual network and the actual devices students will use.',
          '- Press the language button and check both English and Spanish.',
          '- Try **Share → Copy link** and open that link in a new tab. This is also how a student backs up their game.',
          '- Decide pairs or solo. Pairs work very well: one student types, the other reads and watches for typos, and they swap at every step.',
          '- Print the first handout for anyone who prefers paper (every page prints cleanly), or put the handout link where students can open it next to the playground.',
        ],
        es: [
          '- Abre el taller en un dispositivo de estudiante y presiona **Ejecutar**. Deberías ver un piso oscuro con un robot pequeño. Si ves un mensaje rojo, léelo en voz alta: esa es la primera lección de depuración.',
          '- Prueba la página en la red y en los dispositivos reales que usarán los estudiantes.',
          '- Cambia el idioma y revisa tanto el inglés como el español.',
          '- Prueba **Compartir → Copiar enlace** y abre ese enlace en una pestaña nueva. Así también un estudiante respalda su juego.',
          '- Decide si trabajan en parejas o solos. Las parejas funcionan muy bien: uno escribe, el otro lee y vigila los errores, y cambian en cada paso.',
          '- Imprime la primera guía para quien prefiera papel (todas las páginas se imprimen bien), o pon el enlace de la guía donde los estudiantes puedan abrirla junto al taller.',
        ],
      },
    },
    {
      id: 'tour',
      title: { en: 'The playground in two minutes', es: 'El taller en dos minutos' },
      body: {
        en: [
          '- **Code tab:** the editor. Press **Run** (or Ctrl+Enter) to restart the game with the current code.',
          '- **Tweak tab:** the SETTINGS at the top of the code, as sliders and color pickers. Moving a slider edits the code for you. This is the friendliest way in for tablets and first-timers.',
          '- **Red error bar:** if the code has a mistake, a message appears under the game with the line number. Click it to jump to the line.',
          '- **Week picker:** every week has its own saved slot, so students can switch weeks without losing work. "Free play" is the finished game.',
          '- **Catch up:** replaces the current week\'s code with the finished version for that week. The student\'s own code is saved first, and a button brings it back.',
          '- **Reset:** starts the current week over from its beginning.',
          '- **Art:** opens the Pixel Art Editor in a new tab. Students draw with a mouse or finger (with a mirror mode for symmetrical characters), then copy the finished `HERO_ART`-style code into their game. It can also load art from their code to keep editing it. Their drawing is saved in the browser.',
          '- **Share:** makes a link that holds the game itself. Anyone with the link can play it and open a copy to edit. Nothing is stored on a server.',
          '- **Save file:** downloads the game as one `.html` file that runs anywhere, even offline.',
          '- **Download code (.js) / Open a code file…** (inside Share): saves only the code as a `.js` file, or loads one back in. This is the best backup, and the file opens in any code editor.',
          '- **Get my game back:** appears after Catch up or after opening a friend\'s game for editing. It swaps back to the student\'s earlier code (one backup per week slot).',
          '- **A− / A+:** text size, for readability.',
        ],
        es: [
          '- **Pestaña Código:** el editor. Presiona **Ejecutar** (o Ctrl+Enter) para reiniciar el juego con el código actual.',
          '- **Pestaña Ajustes:** los SETTINGS del inicio del código, como controles deslizantes y selectores de color. Al mover un control, el código se edita solo. Es la entrada más amable para tabletas y principiantes.',
          '- **Barra roja de errores:** si el código tiene un error, aparece un mensaje debajo del juego con el número de línea. Haz clic para saltar a esa línea.',
          '- **Selector de semana:** cada semana tiene su propio espacio guardado, así los estudiantes cambian de semana sin perder su trabajo. "Juego libre" es el juego terminado.',
          '- **Ponerme al día:** reemplaza el código de la semana actual con la versión terminada de esa semana. Primero se guarda el código del estudiante y un botón lo recupera.',
          '- **Reiniciar:** empieza de nuevo la semana actual desde su comienzo.',
          '- **Arte:** abre el Editor de arte de píxeles en otra pestaña. Los estudiantes dibujan con el ratón o el dedo (con modo espejo para personajes simétricos) y copian el código terminado, al estilo de `HERO_ART`, a su juego. También puede cargar el arte de su código para seguir editándolo. El dibujo se guarda en el navegador.',
          '- **Compartir:** crea un enlace que contiene el juego mismo. Cualquiera con el enlace puede jugarlo y abrir una copia para editar. Nada se guarda en un servidor.',
          '- **Guardar archivo:** descarga el juego como un solo archivo `.html` que funciona en cualquier lugar, incluso sin internet.',
          '- **Descargar código (.js) / Abrir un archivo de código…** (dentro de Compartir): guarda solo el código como archivo `.js`, o carga uno de vuelta. Es el mejor respaldo, y el archivo se abre en cualquier editor de código.',
          '- **Recuperar mi juego:** aparece después de Ponerme al día o de abrir el juego de un amigo para editarlo. Vuelve al código anterior del estudiante (una copia de respaldo por espacio de semana).',
          '- **A− / A+:** tamaño del texto, para leer mejor.',
        ],
      },
    },
    {
      id: 'language',
      title: { en: 'Supporting English learners', es: 'Apoyar a estudiantes que aprenden inglés' },
      body: {
        en: [
          'Code keywords are English for everyone, which can make coding a language-learning opportunity as well as a technical one.',
          '- Every handout, slide deck and in-game text exists in **English and Spanish**. Students can flip the language at any time, and the playground, the game and the handouts all switch together.',
          '- The starter code carries short Spanish comments next to the English ones. Encourage students to read both.',
          '- Each week has a small **word box**. Introduce the words aloud and have students say them, point to them in the code, and use them in pairs.',
          '- Pair a Spanish-speaking student with an English-speaking student on purpose: both are doing real work, and both teach each other.',
          '- Use short, concrete sentences and let students show you with the screen: "Press Run. What changed?"',
          '- Have a fluent speaker review the Spanish materials before you hand them out. They were written to be natural, not word for word, but a local ear always improves them.',
        ],
        es: [
          'Las palabras del código están en inglés para todos, así que programar puede ser también una oportunidad para aprender el idioma además de un reto técnico.',
          '- Cada guía, presentación y texto del juego existe en **inglés y español**. Los estudiantes pueden cambiar el idioma en cualquier momento, y el taller, el juego y las guías cambian juntos.',
          '- El código inicial trae comentarios cortos en español junto a los de inglés. Anima a leer ambos.',
          '- Cada semana tiene una pequeña **caja de palabras**. Presenta las palabras en voz alta, haz que las digan, que las señalen en el código y que las usen en parejas.',
          '- Junta a propósito a un estudiante hispanohablante con uno anglohablante: los dos hacen trabajo real y se enseñan mutuamente.',
          '- Usa oraciones cortas y concretas, y deja que los estudiantes te muestren con la pantalla: "Presiona Ejecutar. ¿Qué cambió?"',
          '- Pide a un hablante nativo que revise los materiales en español antes de repartirlos. Se escribieron para sonar naturales, no palabra por palabra, pero un oído local siempre los mejora.',
        ],
      },
    },
    {
      id: 'access',
      title: { en: 'Tablets, absences and mixed experience', es: 'Tabletas, ausencias y experiencia mixta' },
      body: {
        en: [
          '- **Tablet only:** a student can play and test every week, and use the **Tweak** tab and **Catch up** to take part fully. Typing a lot of code without a keyboard is hard, so pair them with a typist for build steps, or lend a Bluetooth keyboard.',
          '- **Missed a week:** open the week picker and choose the next week. That starting code is the finished game from the missed week. Nobody has to redo anything.',
          '- **Falling behind mid-session:** press **Catch up**. Stay with the group for the "make it yours" time, which is where most of the learning and fun happens.',
          '- **Finished early:** the **stretch challenge** has hints, not answers. Early finishers can also help a neighbor read an error message (but not type for them).',
          '- **Home use:** the same links work at home on any device. Games are saved in each browser. Students who use more than one device should **Share → Copy link** and paste the link somewhere safe (notes, Classroom) to move their game.',
        ],
        es: [
          '- **Solo tableta:** un estudiante puede jugar y probar cada semana, y usar la pestaña **Ajustes** y **Ponerme al día** para participar por completo. Escribir mucho código sin teclado es difícil, así que júntalo con alguien que escriba en los pasos de construcción, o presta un teclado Bluetooth.',
          '- **Faltó una semana:** abre el selector de semana y elige la semana siguiente. Ese código inicial es el juego terminado de la semana que faltó. Nadie tiene que repetir nada.',
          '- **Se está quedando atrás en la sesión:** presiona **Ponerme al día**. Que se quede con el grupo para el tiempo de "hazlo tuyo", que es donde ocurre la mayor parte del aprendizaje y la diversión.',
          '- **Terminó temprano:** el **reto extra** trae pistas, no respuestas. Quien termina antes también puede ayudar a un compañero a leer un mensaje de error (pero sin escribir por él).',
          '- **Uso en casa:** los mismos enlaces funcionan en casa en cualquier dispositivo. Los juegos se guardan en cada navegador. Quien use más de un dispositivo debe usar **Compartir → Copiar enlace** y pegar el enlace en un lugar seguro (notas, Classroom) para llevar su juego.',
        ],
      },
    },
    {
      id: 'session',
      title: { en: 'Shape of a session', es: 'Forma de una sesión' },
      body: {
        en: [
          'Every week follows the same rhythm, so students always know what comes next:',
          '- **Hook (5 min):** the mission story, then play the game as it is now on the projector.',
          '- **Build (20–30 min):** the numbered steps, one at a time. Read the step, predict what will happen, type it, press Run, compare.',
          '- **Make it yours (15–20 min):** the part students remember. Art, colors, numbers and rules. Protect this time.',
          '- **Share (5 min):** a volunteer shows something; everyone names one thing they learned.',
          'The most useful sentence in the whole course is: **"What do you think will happen when you press Run?"** Prediction turns typing into thinking.',
        ],
        es: [
          'Cada semana sigue el mismo ritmo, para que los estudiantes sepan siempre qué viene:',
          '- **Gancho (5 min):** la historia de la misión y luego jugar en el proyector el juego como está ahora.',
          '- **Construir (20–30 min):** los pasos numerados, uno por uno. Lee el paso, predice qué pasará, escríbelo, presiona Ejecutar y compara.',
          '- **Hazlo tuyo (15–20 min):** lo que los estudiantes recuerdan. Arte, colores, números y reglas. Protege este tiempo.',
          '- **Compartir (5 min):** un voluntario muestra algo; todos dicen una cosa que aprendieron.',
          'La frase más útil de todo el curso es: **"¿Qué crees que pasará cuando presiones Ejecutar?"** Predecir convierte escribir en pensar.',
        ],
      },
    },
    {
      id: 'trouble',
      title: { en: 'Troubleshooting', es: 'Solución de problemas' },
      body: {
        en: [
          '- **The game area is black, with no message:** press **Run** once. If it stays black, the browser may be blocking scripts (check that nothing like a strict extension or filter is active) or the device is very old.',
          '- **A red message appears:** read the line number together, click the message to jump to the line, and look for a missing quote, bracket, comma or a typo in a name.',
          '- **"is not defined":** a name is misspelled, or a step was skipped. Compare with the handout, or press **Catch up**.',
          '- **No sound:** click or press a key inside the game first. Also check the `sound` setting is 1 and the device volume is up.',
          '- **Work disappeared:** games are saved in the browser. Clearing browser data, using a private window, or a device set to erase data at sign-out removes them. Back up with **Share → Copy link**.',
          '- **The playground will not load at all:** it is probably the school filter. Ask IT to allow the course address, or use the portable version.',
          '- **Sandbox note:** games run in an isolated frame for safety. They cannot read the page or other tabs. The only thing they can save is the high score (week 8).',
        ],
        es: [
          '- **El área del juego está negra, sin mensaje:** presiona **Ejecutar** una vez. Si sigue negra, el navegador puede estar bloqueando scripts (revisa que no haya una extensión o filtro estricto) o el dispositivo es muy viejo.',
          '- **Aparece un mensaje rojo:** lean juntos el número de línea, haz clic en el mensaje para saltar a la línea y busca una comilla, paréntesis o coma que falta, o un error de escritura en un nombre.',
          '- **"is not defined":** un nombre está mal escrito o se saltó un paso. Compara con la guía o presiona **Ponerme al día**.',
          '- **No hay sonido:** primero haz clic o presiona una tecla dentro del juego. Revisa también que el ajuste `sound` sea 1 y que el volumen del dispositivo esté alto.',
          '- **Desapareció el trabajo:** los juegos se guardan en el navegador. Borrar los datos del navegador, usar una ventana privada o un dispositivo configurado para borrar datos al cerrar sesión los elimina. Respalda con **Compartir → Copiar enlace**.',
          '- **El taller no carga:** probablemente es el filtro de la escuela. Pide a TI que permita la dirección del curso o usa la versión portátil.',
          '- **Nota sobre el aislamiento:** los juegos se ejecutan en un marco aislado por seguridad. No pueden leer la página ni otras pestañas. Lo único que pueden guardar es el récord (semana 8).',
        ],
      },
    },
    {
      id: 'privacy',
      title: { en: 'Privacy and safety', es: 'Privacidad y seguridad' },
      body: {
        en: [
          '- **No accounts and no data collection.** The site has no sign-in, no analytics and no server storage of student work.',
          '- A shared link contains only the game code. It carries no name, no school and no device information.',
          '- Remind students **not to put their full name, school, address or other personal details in their game**, since a shared game can be passed along by anyone.',
          '- Games are cartoon-level action: glitches pop into pixels. There is no blood and no chat.',
          '- Student code runs inside a sandboxed frame, separate from the rest of the page.',
        ],
        es: [
          '- **Sin cuentas y sin recopilación de datos.** El sitio no tiene inicio de sesión, ni analíticas, ni guarda el trabajo de los estudiantes en un servidor.',
          '- Un enlace compartido contiene solo el código del juego. No lleva nombre, escuela ni información del dispositivo.',
          '- Recuerda a los estudiantes **no poner su nombre completo, escuela, dirección ni otros datos personales en su juego**, porque cualquiera puede pasar un juego compartido.',
          '- La acción es de nivel caricatura: los glitches estallan en píxeles. No hay sangre ni chat.',
          '- El código de los estudiantes se ejecuta en un marco aislado, separado del resto de la página.',
        ],
      },
    },
    {
      id: 'assessment',
      title: { en: 'Assessment and showcase', es: 'Evaluación y muestra' },
      body: {
        en: [
          'Each week lists a few things to **look for**, written as observable behaviors: "can point to the line that does X", "changed a number on purpose". Use them as quick checks while you circulate, not as a test.',
          'Good evidence of learning in this course is a student who can **predict** what a change will do, **find** the line responsible, and **fix** a mistake after reading the error message.',
          'Week 6 is built around a **playtest showcase**. If you have an audience (families, another class), this is the moment: students demonstrate their own game and explain one thing they built.',
        ],
        es: [
          'Cada semana lista algunas cosas que **observar**, escritas como conductas visibles: "puede señalar la línea que hace X", "cambió un número a propósito". Úsalas como revisiones rápidas mientras recorres el salón, no como un examen.',
          'Una buena evidencia de aprendizaje en este curso es un estudiante que puede **predecir** qué hará un cambio, **encontrar** la línea responsable y **arreglar** un error después de leer el mensaje.',
          'La semana 6 se centra en una **muestra de pruebas de juego**. Si tienes público (familias, otra clase), este es el momento: los estudiantes muestran su juego y explican una cosa que construyeron.',
        ],
      },
    },
  ],
};
