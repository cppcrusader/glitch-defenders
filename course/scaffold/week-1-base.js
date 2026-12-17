/*
 * GLITCH DEFENDERS
 * Glitches are swarming your base! Build the game that fights back.
 * ¡Los glitches están invadiendo tu base! Crea el juego que los detiene.
 *
 * Move: arrow keys, WASD, or drag with your finger / mouse.
 * Mover: flechas, WASD, o arrastra con el dedo / ratón.
 */

// ===== SETTINGS / AJUSTES: change a number, press Run, see what happens! =====
const SETTINGS = {
  heroSpeed: 200,      // Hero speed | Velocidad del héroe [100-400]
  heroColor: '#4de3ff',   // Hero color | Color del héroe
  glitchColor: '#ff4d9d', // Glitch color | Color de los glitches
  bulletColor: '#fff176', // Bullet color | Color de las balas
  bgColor: '#1b1033',     // Background color | Color del fondo
};
// ===== END OF SETTINGS / FIN DE LOS AJUSTES =====

// ===== PIXEL ART / ARTE DE PIXELES: every letter is one pixel, '.' is empty =====
const HERO_ART = [
  '....ww....',
  '....kk....',
  '..aaaaaa..',
  '.aaaaaaaa.',
  '.awwaawwa.',
  '.awkaawka.',
  '.aaaaaaaa.',
  '..aakkaa..',
  '.aa.aa.aa.',
  '.kk....kk.',
];

const GLITCH_ART = [
  'k........k',
  '.k......k.',
  '..kkkkkk..',
  '.kaaaaaak.',
  'kaawaawaak',
  'kaakaakaak',
  '.kaaaaaak.',
  'k.kkkkkk.k',
  'k.k....k.k',
  '..k....k..',
];

const BULLET_ART = [
  '.a.',
  'aaa',
  '.a.',
];

function color(css) {
  return Phaser.Display.Color.HexStringToColor(css).color;
}

// Provided for you: turns the pixel art into pictures the game can use.
// Ya incluido: convierte el arte de pixeles en imágenes para el juego.
function makeArt(scene) {
  Kit.pixelTexture(scene, 'hero', HERO_ART,
    { a: SETTINGS.heroColor, k: '#10131f', w: '#ffffff' }, 4);
  Kit.pixelTexture(scene, 'glitch', GLITCH_ART,
    { a: SETTINGS.glitchColor, k: '#10131f', w: '#ffffff' }, 4);
  Kit.pixelTexture(scene, 'bullet', BULLET_ART,
    { a: SETTINGS.bulletColor }, 4);
  Kit.pixelTexture(scene, 'spark', ['aa', 'aa'], { a: '#ffffff' }, 3);

  // A faint grid for the floor. / Una cuadrícula tenue para el piso.
  const W = scene.scale.width;
  const H = scene.scale.height;
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  g.fillStyle(color(SETTINGS.bgColor), 1);
  g.fillRect(0, 0, W, H);
  g.lineStyle(1, 0xffffff, 0.06);
  for (let x = 0; x <= W; x += 40) g.lineBetween(x, 0, x, H);
  for (let y = 0; y <= H; y += 40) g.lineBetween(0, y, W, y);
  g.generateTexture('floor', W, H);
  g.destroy();
}

// ===== THE GAME / EL JUEGO =====
class MainScene extends Phaser.Scene {
  constructor() {
    super('Main');
  }

  create() {
    const W = this.scale.width;
    const H = this.scale.height;

    makeArt(this);
    this.add.image(W / 2, H / 2, 'floor');

    // TODO week 1: add the hero / agrega al héroe
  }

  update() {
    // TODO week 1: move the hero / mueve al héroe
  }

  // New methods go below this line. / Los métodos nuevos van debajo de esta línea.
}

// ===== START THE GAME / EMPEZAR EL JUEGO =====
new Phaser.Game({
  type: Phaser.AUTO,
  width: 800,
  height: 480,
  parent: 'game',
  pixelArt: true,
  backgroundColor: SETTINGS.bgColor,
  physics: { default: 'arcade', arcade: { debug: false } },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [MainScene],
});
