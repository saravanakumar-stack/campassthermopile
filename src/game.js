export class Game3 {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.state = 'menu';
    this.last = 0;
    this.accumulator = 0;
  }
  start() {
    requestAnimationFrame(t => this.loop(t));
  }
  loop(time) {
    const dt = Math.min((time - this.last) / 1000 || 0, 0.033);
    this.last = time;
    this.accumulator += dt;
    while (this.accumulator >= 1 / 60) {
      this.update(1 / 60);
      this.accumulator -= 1 / 60;
    }
    this.render();
    requestAnimationFrame(t => this.loop(t));
  }
  update(dt) {}
  render() {
    this.ctx.fillStyle = '#091827';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }
  constrainPlayer(player) {
    player.x = Math.max(0, Math.min(this.canvas.width - player.w, player.x));
    if (player.y > this.canvas.height + 50) player.y = 420;
  }
}
