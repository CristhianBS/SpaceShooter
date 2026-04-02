export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    // Fondo
    this.add.rectangle(0, 0, width, height, 0x000022).setOrigin(0);

    // Texto placeholder mientras se implementan las mecanicas
    this.add
      .text(width / 2, height / 2, 'Fase 2: Mecanicas\n(proximamente)', {
        fontSize: '28px',
        fill: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5);

    this.input.keyboard.once('keydown-ESC', () => {
      this.scene.start('MenuScene');
    });
  }
}
