export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    window.addEventListener('keydown', e => {
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
      if (['ArrowLeft','ArrowRight','ArrowUp','Space','KeyA','KeyD','KeyW','KeyE','KeyF','Escape'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', e => this.keys.delete(e.code));
  }
  down(code) { return this.keys.has(code); }
  consume(code) { if (!this.pressed.has(code)) return false; this.pressed.delete(code); return true; }
  endFrame() { this.pressed.clear(); }
}
