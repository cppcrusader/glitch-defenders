/*
 * GLITCH DEFENDERS
 * Glitches are swarming your base! Your blaster fires by itself.
 * Your job: stay alive, steer, and pick upgrades when you level up.
 *
 * ¡Los glitches están invadiendo tu base! Tu blaster dispara solo.
 * Tu trabajo: sobrevivir, moverte y elegir mejoras al subir de nivel.
 *
 * HOW TO PLAY / CÓMO JUGAR
 *   Move: arrow keys, WASD, or drag with your finger / mouse.
 *   Mover: flechas, WASD, o arrastra con el dedo / ratón.
 */

// =====================================================================
//  SETTINGS / AJUSTES
//  Change a number, press Run, and see what happens!
//  ¡Cambia un número, presiona Ejecutar y mira qué pasa!
// =====================================================================
const SETTINGS = {
  heroSpeed: 200,      // Hero speed | Velocidad del héroe [100-400]
  heroHealth: 5,       // Hero health | Vida del héroe [1-10]
  fireDelay: 450,      // Time between shots, lower is faster | Tiempo entre disparos, menos es más rápido [120-1000]
  bulletSpeed: 420,    // Bullet speed | Velocidad de la bala [200-800]
  bulletDamage: 1,     // Bullet damage | Daño de la bala [1-5]
  glitchSpeed: 70,     // Glitch speed | Velocidad de los glitches [20-160]
  glitchHealth: 2,     // Glitch health | Vida de los glitches [1-6]
  spawnDelay: 1100,    // Time between glitches | Tiempo entre glitches [300-3000]
  killsPerLevel: 8,    // Glitches needed to level up | Glitches para subir de nivel [3-20]
  sound: 1,            // Sound: 1 on, 0 off | Sonido: 1 sí, 0 no [0-1]
  heroColor: '#4de3ff',   // Hero color | Color del héroe
  glitchColor: '#ff4d9d', // Glitch color | Color de los glitches
  bulletColor: '#fff176', // Bullet color | Color de las balas
  bgColor: '#1b1033',     // Background color | Color del fondo
};
// =====================================================================
//  END OF SETTINGS / FIN DE LOS AJUSTES
// =====================================================================

// Words shown on screen. Add your own language or change the words!
// Palabras en pantalla. ¡Agrega tu idioma o cambia las palabras!
const TEXT = {
  en: {
    wave: 'Wave', score: 'Score', level: 'Level',
    hint: 'Drag or use arrow keys / WASD to move. Your blaster fires by itself!',
    levelUp: 'LEVEL UP! Pick an upgrade',
    gameOver: 'GLITCHED!', again: 'Tap or press SPACE to play again',
    fire: 'Faster blaster', damage: 'Stronger shots', speed: 'Speedy boots', heal: 'Repair +2',
    newWave: 'Wave',
  },
  es: {
    wave: 'Oleada', score: 'Puntos', level: 'Nivel',
    hint: 'Arrastra o usa flechas / WASD para moverte. ¡Tu blaster dispara solo!',
    levelUp: '¡SUBISTE DE NIVEL! Elige una mejora',
    gameOver: '¡GLITCHEADO!', again: 'Toca o presiona ESPACIO para jugar otra vez',
    fire: 'Blaster más rápido', damage: 'Disparos más fuertes', speed: 'Botas veloces', heal: 'Reparar +2',
    newWave: 'Oleada',
  },
};
const words = TEXT[window.LANG] || TEXT.en;

// ---------------------------------------------------------------------
//  PIXEL ART  -  every letter is one pixel. '.' is empty.
//  ARTE DE PIXELES  -  cada letra es un pixel. '.' es vacío.
// ---------------------------------------------------------------------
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

function makeArt(scene) {
  Kit.pixelTexture(scene, 'hero', HERO_ART,
    { a: SETTINGS.heroColor, k: '#10131f', w: '#ffffff' }, 4);
  Kit.pixelTexture(scene, 'glitch', GLITCH_ART,
    { a: SETTINGS.glitchColor, k: '#10131f', w: '#ffffff' }, 4);
  Kit.pixelTexture(scene, 'bullet', BULLET_ART,
    { a: SETTINGS.bulletColor }, 4);
  Kit.pixelTexture(scene, 'spark', ['aa', 'aa'], { a: '#ffffff' }, 3);

  // A faint grid for the floor.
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

function playSound(name) {
  if (SETTINGS.sound) Kit.Sfx.play(name);
}

// ---------------------------------------------------------------------
//  THE GAME  /  EL JUEGO
// ---------------------------------------------------------------------
class MainScene extends Phaser.Scene {
  constructor() {
    super('Main');
  }

  create() {
    const W = this.scale.width;
    const H = this.scale.height;

    // Things that can change during the game. / Cosas que cambian al jugar.
    this.stats = {
      health: SETTINGS.heroHealth,
      maxHealth: SETTINGS.heroHealth,
      fireDelay: SETTINGS.fireDelay,
      damage: SETTINGS.bulletDamage,
      speed: SETTINGS.heroSpeed,
    };
    this.score = 0;
    this.kills = 0;
    this.level = 1;
    this.wave = 1;
    this.killsToLevel = SETTINGS.killsPerLevel;
    this.nextShot = 0;
    this.invulnerableUntil = 0;
    this.gameIsOver = false;
    this.choosingUpgrade = false;

    makeArt(this);
    this.add.image(W / 2, H / 2, 'floor');

    // The hero. / El héroe.
    this.hero = this.physics.add.sprite(W / 2, H / 2, 'hero');
    this.hero.setCollideWorldBounds(true);
    this.hero.body.setSize(26, 30);
    this.hero.setDepth(5);

    this.glitches = this.physics.add.group();
    this.bullets = this.physics.add.group();
    this.controls = Kit.Controls.create(this);

    // What happens when things touch. / Qué pasa cuando las cosas se tocan.
    this.physics.add.overlap(this.bullets, this.glitches, this.onBulletHitsGlitch, null, this);
    this.physics.add.overlap(this.hero, this.glitches, this.onGlitchHitsHero, null, this);

    // Pop effect. / Efecto de explosión.
    this.pop = this.add.particles(0, 0, 'spark', {
      speed: { min: 50, max: 190 },
      lifespan: 450,
      scale: { start: 1.4, end: 0 },
      tint: color(SETTINGS.glitchColor),
      emitting: false,
    });
    this.pop.setDepth(6);

    // Timers: glitches appear, and waves get harder.
    this.spawner = this.time.addEvent({
      delay: SETTINGS.spawnDelay,
      loop: true,
      callback: this.spawnGlitch,
      callbackScope: this,
    });
    this.waveTimer = this.time.addEvent({
      delay: 20000,
      loop: true,
      callback: this.startNextWave,
      callbackScope: this,
    });

    // On-screen text. / Texto en pantalla.
    const style = { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#ffffff' };
    this.healthText = this.add.text(14, 10, '', style).setDepth(20);
    this.scoreText = this.add.text(W - 14, 10, '', style).setOrigin(1, 0).setDepth(20);
    this.waveText = this.add.text(W / 2, 10, '', style).setOrigin(0.5, 0).setDepth(20);
    this.levelText = this.add.text(14, 36, '', { ...style, fontSize: '16px', color: '#b8c4ff' }).setDepth(20);
    this.hintText = this.add.text(W / 2, H - 18, words.hint,
      { ...style, fontSize: '15px', color: '#b8c4ff' }).setOrigin(0.5, 1).setDepth(20);
    this.tweens.add({ targets: this.hintText, alpha: 0, delay: 6000, duration: 1500 });
    this.refreshHud();
  }

  update(time) {
    if (this.gameIsOver || this.choosingUpgrade) return;

    // Move the hero. / Mover al héroe.
    const move = this.controls.move();
    this.hero.setVelocity(move.x * this.stats.speed, move.y * this.stats.speed);

    // Glitches chase the hero. / Los glitches persiguen al héroe.
    this.glitches.getChildren().forEach((glitch) => {
      this.physics.moveToObject(glitch, this.hero, glitch.speed);
    });

    // Auto-fire at the nearest glitch. / Disparo automático al más cercano.
    if (time >= this.nextShot) {
      const target = this.findNearestGlitch();
      if (target) {
        this.fireAt(target);
        this.nextShot = time + this.stats.fireDelay;
      }
    }

    // Clean up bullets that flew off screen. / Quitar balas fuera de pantalla.
    this.bullets.getChildren().forEach((bullet) => {
      if (bullet.x < -20 || bullet.x > this.scale.width + 20 ||
          bullet.y < -20 || bullet.y > this.scale.height + 20) {
        bullet.destroy();
      }
    });
  }

  // ---- Glitches --------------------------------------------------------
  spawnGlitch() {
    if (this.gameIsOver || this.choosingUpgrade) return;
    const W = this.scale.width;
    const H = this.scale.height;
    const side = Phaser.Math.Between(0, 3);
    let x;
    let y;
    if (side === 0) { x = Phaser.Math.Between(0, W); y = -24; }
    else if (side === 1) { x = W + 24; y = Phaser.Math.Between(0, H); }
    else if (side === 2) { x = Phaser.Math.Between(0, W); y = H + 24; }
    else { x = -24; y = Phaser.Math.Between(0, H); }

    const glitch = this.glitches.create(x, y, 'glitch');
    glitch.body.setSize(28, 28);
    glitch.setDepth(4);
    // Glitches get tougher as waves go by. / Se ponen más duros con cada oleada.
    glitch.hp = SETTINGS.glitchHealth + Math.floor((this.wave - 1) / 3);
    glitch.speed = SETTINGS.glitchSpeed * (1 + 0.08 * (this.wave - 1)) * Phaser.Math.FloatBetween(0.85, 1.15);
  }

  findNearestGlitch() {
    let best = null;
    let bestDistance = 380; // Only shoot things that are close enough.
    this.glitches.getChildren().forEach((glitch) => {
      const d = Phaser.Math.Distance.Between(this.hero.x, this.hero.y, glitch.x, glitch.y);
      if (d < bestDistance) {
        bestDistance = d;
        best = glitch;
      }
    });
    return best;
  }

  // ---- Shooting --------------------------------------------------------
  fireAt(target) {
    const angle = Phaser.Math.Angle.Between(this.hero.x, this.hero.y, target.x, target.y);
    const bullet = this.bullets.create(this.hero.x, this.hero.y, 'bullet');
    bullet.setDepth(3);
    bullet.setRotation(angle);
    bullet.body.setSize(12, 12);
    this.physics.velocityFromRotation(angle, SETTINGS.bulletSpeed, bullet.body.velocity);
    playSound('shoot');
  }

  onBulletHitsGlitch(bullet, glitch) {
    if (!bullet.active || !glitch.active) return;
    bullet.destroy();
    glitch.hp -= this.stats.damage;
    glitch.setTintFill(0xffffff);
    this.time.delayedCall(60, () => glitch.active && glitch.clearTint());

    if (glitch.hp <= 0) {
      this.pop.explode(10, glitch.x, glitch.y);
      glitch.destroy();
      playSound('pop');
      this.score += 10;
      this.kills += 1;
      if (this.kills >= this.killsToLevel) this.levelUp();
      this.refreshHud();
    }
  }

  // ---- Getting hurt ----------------------------------------------------
  onGlitchHitsHero(hero, glitch) {
    if (this.gameIsOver || this.time.now < this.invulnerableUntil) return;
    this.invulnerableUntil = this.time.now + 1000;
    this.stats.health -= 1;
    this.cameras.main.shake(140, 0.006);
    playSound('hurt');
    this.pop.explode(6, glitch.x, glitch.y);
    glitch.destroy();
    this.tweens.add({ targets: this.hero, alpha: 0.25, duration: 80, yoyo: true, repeat: 5,
      onComplete: () => this.hero.setAlpha(1) });
    this.refreshHud();
    if (this.stats.health <= 0) this.endGame();
  }

  // ---- Waves -----------------------------------------------------------
  startNextWave() {
    if (this.gameIsOver) return;
    this.wave += 1;
    this.spawner.delay = Math.max(300, SETTINGS.spawnDelay * Math.pow(0.9, this.wave - 1));
    playSound('wave');
    const banner = this.add.text(this.scale.width / 2, this.scale.height / 2 - 60,
      words.newWave + ' ' + this.wave,
      { fontFamily: 'system-ui, sans-serif', fontSize: '48px', fontStyle: 'bold', color: '#ffffff' })
      .setOrigin(0.5).setDepth(30);
    this.tweens.add({ targets: banner, alpha: 0, y: banner.y - 30, duration: 1400,
      onComplete: () => banner.destroy() });
    this.refreshHud();
  }

  // ---- Level up --------------------------------------------------------
  levelUp() {
    this.kills = 0;
    this.level += 1;
    this.killsToLevel = Math.round(this.killsToLevel * 1.25);
    this.choosingUpgrade = true;
    this.physics.pause();
    this.spawner.paused = true;
    this.waveTimer.paused = true;
    this.hero.setVelocity(0, 0);
    playSound('levelup');

    const W = this.scale.width;
    const H = this.scale.height;
    const ui = this.add.container(0, 0).setDepth(100);
    ui.add(this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.6));
    ui.add(this.add.text(W / 2, 90, words.levelUp,
      { fontFamily: 'system-ui, sans-serif', fontSize: '32px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5));

    const upgrades = [
      { label: words.fire, apply: () => { this.stats.fireDelay = Math.max(90, this.stats.fireDelay * 0.8); } },
      { label: words.damage, apply: () => { this.stats.damage += 1; } },
      { label: words.speed, apply: () => { this.stats.speed *= 1.15; } },
      { label: words.heal, apply: () => { this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 2); } },
    ];
    const choices = Phaser.Utils.Array.Shuffle(upgrades).slice(0, 3);

    let chosen = false;
    const pick = (upgrade) => {
      if (chosen) return;
      chosen = true;
      upgrade.apply();
      ui.destroy();
      this.input.keyboard.off('keydown-ONE');
      this.input.keyboard.off('keydown-TWO');
      this.input.keyboard.off('keydown-THREE');
      this.physics.resume();
      this.spawner.paused = false;
      this.waveTimer.paused = false;
      this.choosingUpgrade = false;
      this.refreshHud();
    };

    choices.forEach((upgrade, i) => {
      const x = W / 2 + (i - 1) * 230;
      const card = this.add.rectangle(x, H / 2 + 10, 200, 150, 0x2b2160)
        .setStrokeStyle(3, color(SETTINGS.heroColor))
        .setInteractive({ useHandCursor: true });
      const number = this.add.text(x, H / 2 - 40, String(i + 1),
        { fontFamily: 'system-ui, sans-serif', fontSize: '36px', color: SETTINGS.heroColor }).setOrigin(0.5);
      const label = this.add.text(x, H / 2 + 25, upgrade.label,
        { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#ffffff', align: 'center',
          wordWrap: { width: 170 } }).setOrigin(0.5);
      card.on('pointerover', () => card.setFillStyle(0x40328a));
      card.on('pointerout', () => card.setFillStyle(0x2b2160));
      card.on('pointerdown', () => pick(upgrade));
      ui.add([card, number, label]);
    });
    this.input.keyboard.on('keydown-ONE', () => pick(choices[0]));
    this.input.keyboard.on('keydown-TWO', () => choices[1] && pick(choices[1]));
    this.input.keyboard.on('keydown-THREE', () => choices[2] && pick(choices[2]));
  }

  // ---- Game over -------------------------------------------------------
  endGame() {
    this.gameIsOver = true;
    this.physics.pause();
    this.hero.setTint(0xff5555);
    playSound('gameover');

    const W = this.scale.width;
    const H = this.scale.height;
    this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.55).setDepth(100);
    this.add.text(W / 2, H / 2 - 40, words.gameOver,
      { fontFamily: 'system-ui, sans-serif', fontSize: '64px', fontStyle: 'bold', color: '#ffffff' })
      .setOrigin(0.5).setDepth(101);
    this.add.text(W / 2, H / 2 + 20, words.score + ': ' + this.score,
      { fontFamily: 'system-ui, sans-serif', fontSize: '28px', color: '#ffe680' })
      .setOrigin(0.5).setDepth(101);
    this.add.text(W / 2, H / 2 + 70, words.again,
      { fontFamily: 'system-ui, sans-serif', fontSize: '20px', color: '#b8c4ff' })
      .setOrigin(0.5).setDepth(101);

    // Wait a moment so a frantic tap doesn't restart by accident.
    this.time.delayedCall(700, () => {
      this.input.once('pointerdown', () => this.scene.restart());
      this.input.keyboard.once('keydown-SPACE', () => this.scene.restart());
    });
  }

  // ---- Screen text -----------------------------------------------------
  refreshHud() {
    const hearts = '♥'.repeat(Math.max(0, this.stats.health));
    const empty = '♡'.repeat(Math.max(0, this.stats.maxHealth - this.stats.health));
    this.healthText.setText(hearts + empty).setColor('#ff7a9c');
    this.scoreText.setText(words.score + ': ' + this.score);
    this.waveText.setText(words.wave + ' ' + this.wave);
    this.levelText.setText(words.level + ' ' + this.level + '   ' + this.kills + '/' + this.killsToLevel);
  }
}

// ---------------------------------------------------------------------
//  START THE GAME  /  EMPEZAR EL JUEGO
// ---------------------------------------------------------------------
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
