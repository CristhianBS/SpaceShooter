export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOverScene' });
  }

  init(data) {
    this.finalScore = data.score || 0;
  }

  create() {
    const { width, height } = this.scale;

    this.add.rectangle(0, 0, width, height, 0x000022).setOrigin(0);

    this.add
      .text(width / 2, height / 3, 'GAME OVER', {
        fontSize: '48px',
        fill: '#ff4444',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2, `Puntuacion: ${this.finalScore}`, {
        fontSize: '28px',
        fill: '#ffffff',
      })
      .setOrigin(0.5);

    const restartText = this.add
      .text(width / 2, height / 2 + 80, 'Presiona ENTER para reintentar', {
        fontSize: '20px',
        fill: '#aaaaaa',
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: restartText,
      alpha: 0,
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    this.input.keyboard.once('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });

    // Reiniciar con tap en tactil
    this.input.once('pointerdown', () => {
      this.scene.start('GameScene');
    });
  }
}
