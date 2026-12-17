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
};
