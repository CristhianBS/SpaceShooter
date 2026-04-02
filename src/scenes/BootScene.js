export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Carga de assets (imagenes, audio)
    this.load.image('player', 'assets/images/player.png');
    this.load.image('obstacle', 'assets/images/obstacle.png');
    this.load.image('bullet', 'assets/images/bullet.png');
    this.load.image('background', 'assets/images/background.png');
  }

  create() {
    this.scene.start('MenuScene');
  }
}
