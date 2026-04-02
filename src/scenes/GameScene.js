export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    // Fondo
    this.add.image(width / 2, height / 2, 'background');

    // Puntuacion
    this.score = 0;
    this.scoreText = this.add
      .text(16, 16, 'Puntos: 0', { fontSize: '22px', fill: '#ffffff' })
      .setDepth(10);

    // Grupos
    this.bullets = this.physics.add.group();
    this.obstacles = this.physics.add.group();

    // Nave del jugador
    this.player = this.physics.add.sprite(width / 2, height - 60, 'player');
    this.player.setCollideWorldBounds(true);

    // Controles de teclado
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Disparo con tap en pantalla tactil
    this.input.on('pointerdown', () => this.shoot());

    // Control tactil: mover nave arrastrando
    this.input.on('pointermove', (pointer) => {
      if (pointer.isDown) {
        this.player.x = Phaser.Math.Clamp(pointer.x, 24, width - 24);
      }
    });

    // Cadencia de disparo
    this.lastFired = 0;

    // Dificultad inicial
    this.spawnDelay = 1200;
    this.minSpeed = 120;
    this.maxSpeed = 260;

    // Temporizador de spawn
    this.obstacleTimer = this.time.addEvent({
      delay: this.spawnDelay,
      callback: this.spawnObstacle,
      callbackScope: this,
      loop: true,
    });

    // Aumentar dificultad cada 10 segundos
    this.time.addEvent({
      delay: 10000,
      callback: this.increaseDifficulty,
      callbackScope: this,
      loop: true,
    });

    // Colisiones
    this.physics.add.overlap(this.bullets, this.obstacles, this.hitObstacle, null, this);
    this.physics.add.overlap(this.player, this.obstacles, this.playerHit, null, this);
  }

  update() {
    // Movimiento horizontal con teclado
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-320);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(320);
    } else {
      this.player.setVelocityX(0);
    }

    // Disparo con espacio
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.shoot();
    }

    // Limpiar objetos fuera de pantalla
    this.bullets.getChildren().forEach((b) => { if (b.y < -20) b.destroy(); });
    this.obstacles.getChildren().forEach((o) => { if (o.y > this.scale.height + 40) o.destroy(); });
  }

  shoot() {
    const now = this.time.now;
    if (now - this.lastFired < 250) return;
    this.lastFired = now;

    const bullet = this.bullets.create(this.player.x, this.player.y - 30, 'bullet');
    bullet.setVelocityY(-500);
    bullet.body.allowGravity = false;
  }

  spawnObstacle() {
    const x = Phaser.Math.Between(24, this.scale.width - 24);
    const obs = this.obstacles.create(x, -24, 'obstacle');
    obs.setVelocityY(Phaser.Math.Between(this.minSpeed, this.maxSpeed));
    obs.body.allowGravity = false;
  }

  increaseDifficulty() {
    // Spawn mas rapido (minimo 400ms)
    this.spawnDelay = Math.max(400, this.spawnDelay - 100);
    this.obstacleTimer.reset({
      delay: this.spawnDelay,
      callback: this.spawnObstacle,
      callbackScope: this,
      loop: true,
    });

    // Obstaculos mas veloces
    this.minSpeed = Math.min(this.minSpeed + 20, 300);
    this.maxSpeed = Math.min(this.maxSpeed + 30, 500);
  }

  hitObstacle(bullet, obstacle) {
    bullet.destroy();
    obstacle.destroy();
    this.score += 10;
    this.scoreText.setText(`Puntos: ${this.score}`);
  }

  playerHit() {
    this.obstacleTimer.remove();
    this.physics.pause();
    this.scene.start('GameOverScene', { score: this.score });
  }
}
