export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  create() {
    this.generateAssets();
    this.scene.start('MenuScene');
  }

  generateAssets() {
    // --- player: nave triangular azul 48x48 ---
    const playerGfx = this.make.graphics({ x: 0, y: 0, add: false });
    playerGfx.fillStyle(0x64b4ff);
    playerGfx.fillTriangle(24, 0, 0, 48, 48, 48);
    playerGfx.fillStyle(0xb4dcff);
    playerGfx.fillTriangle(24, 8, 8, 42, 40, 42);
    playerGfx.generateTexture('player', 48, 48);
    playerGfx.destroy();

    // --- bullet: rectangulo amarillo 8x20 ---
    const bulletGfx = this.make.graphics({ x: 0, y: 0, add: false });
    bulletGfx.fillStyle(0xffe632);
    bulletGfx.fillRect(0, 0, 8, 20);
    bulletGfx.fillStyle(0xfffff0);
    bulletGfx.fillRect(2, 0, 4, 5);
    bulletGfx.generateTexture('bullet', 8, 20);
    bulletGfx.destroy();

    // --- obstacle: asteroide gris 48x48 ---
    const obsGfx = this.make.graphics({ x: 0, y: 0, add: false });
    obsGfx.fillStyle(0x8c7864);
    obsGfx.fillCircle(24, 24, 22);
    obsGfx.fillStyle(0xaa9682);
    obsGfx.fillCircle(24, 24, 18);
    obsGfx.fillStyle(0x8c7864);
    obsGfx.fillCircle(16, 18, 5);
    obsGfx.fillCircle(30, 28, 4);
    obsGfx.generateTexture('obstacle', 48, 48);
    obsGfx.destroy();

    // --- background: cielo estrellado 480x720 ---
    const bgGfx = this.make.graphics({ x: 0, y: 0, add: false });
    bgGfx.fillStyle(0x000016);
    bgGfx.fillRect(0, 0, 480, 720);
    const stars = [
      [45,32],[120,80],[230,15],[380,60],[60,150],[300,200],[420,130],
      [150,250],[350,300],[80,400],[240,450],[460,380],[30,500],[190,550],
      [400,520],[110,620],[320,680],[450,700],[200,350],[270,100],
      [500,90],[140,470],[370,170],[50,260],[290,590],[430,440],
      [170,720],[310,330],[90,710],[480,250],
    ];
    bgGfx.fillStyle(0xffffff);
    stars.forEach(([x, y]) => bgGfx.fillRect(x % 480, y % 720, 2, 2));
    bgGfx.generateTexture('background', 480, 720);
    bgGfx.destroy();
  }
}
