export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.add.rectangle(0, 0, width, height, 0x000022).setOrigin(0);

    this.add
      .text(width / 2, height / 3, 'SPACE SHOOTER', {
        fontSize: '48px',
        fill: '#ffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    const startText = this.add
      .text(width / 2, height / 2 + 40, 'Presiona ENTER para jugar', {
        fontSize: '22px',
        fill: '#aaaaaa',
      })
      .setOrigin(0.5);

    // Parpadeo del texto
    this.tweens.add({
      targets: startText,
      alpha: 0,
      duration: 700,
      yoyo: true,
      repeat: -1,
    });

    this.input.keyboard.once('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });
  }
}
