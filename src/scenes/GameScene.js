export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    // Fondo
    this.add.image(width / 2, height / 2, 'background');

    // Grupo de balas
    this.bullets = this.physics.add.group();

    // Grupo de obstaculos
    this.obstacles = this.physics.add.group();

    // Nave del jugador
    this.player = this.physics.add.sprite(width / 2, height - 60, 'player');
    this.player.setCollideWorldBounds(true);

    // Controles de teclado
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Disparo con tap en pantalla tactil
    this.input.on('pointerdown', (pointer) => {
      this.player.x = pointer.x;
      this.shoot();
    });

    // Control tactil: mover nave arrastrando
    this.input.on('pointermove', (pointer) => {
      if (pointer.isDown) {
        this.player.x = Phaser.Math.Clamp(pointer.x, 24, width - 24);
      }
    });

    // Temporizador de spawn de obstaculos
    this.obstacleTimer = this.time.addEvent({
      delay: 1200,
      callback: this.spawnObstacle,
      callbackScope: this,
      loop: true,
    });

    // Control de cadencia de disparo
    this.lastFired = 0;

    // Colision bala - obstaculo
    this.physics.add.overlap(
      this.bullets,
      this.obstacles,
      this.hitObstacle,
      null,
      this
    );

    // Colision obstaculo - jugador
    this.physics.add.overlap(
      this.player,
      this.obstacles,
      this.playerHit,
      null,
      this
    );
  }

  update(time) {
    const { width } = this.scale;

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
      this.shoot(time);
    }

    // Limpiar balas fuera de pantalla
    this.bullets.getChildren().forEach((bullet) => {
      if (bullet.y < -20) bullet.destroy();
    });

    // Limpiar obstaculos fuera de pantalla
    this.obstacles.getChildren().forEach((obs) => {
      if (obs.y > this.scale.height + 40) obs.destroy();
    });
  }

  shoot(time) {
    const now = this.time.now;
    if (now - this.lastFired < 250) return; // cadencia: 1 bala cada 250ms
    this.lastFired = now;

    const bullet = this.bullets.create(this.player.x, this.player.y - 30, 'bullet');
    bullet.setVelocityY(-500);
    bullet.body.allowGravity = false;
  }

  spawnObstacle() {
    const x = Phaser.Math.Between(24, this.scale.width - 24);
    const obs = this.obstacles.create(x, -24, 'obstacle');
    const speed = Phaser.Math.Between(120, 260);
    obs.setVelocityY(speed);
    obs.body.allowGravity = false;
  }

  hitObstacle(bullet, obstacle) {
    bullet.destroy();
    obstacle.destroy();
  }

  playerHit(player, obstacle) {
    this.obstacleTimer.remove();
    this.physics.pause();
    this.scene.start('GameOverScene', { score: 0 });
  }
}
