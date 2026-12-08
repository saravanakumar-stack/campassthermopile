export class Player3 {
  constructor(x = 80, y = 420) {
    this.x=x; this.y=y; this.w=24; this.h=34; this.vx=0; this.vy=0;
    this.speed=190; this.jump=430; this.grounded=false; this.facing=1; this.health=100;
  }
  move(input, dt, friction = 1) {
    const left=input.down('ArrowLeft')||input.down('KeyA');
    const right=input.down('ArrowRight')||input.down('KeyD');
    if (left) { this.vx -= this.speed * 7 * dt * friction; this.facing=-1; }
    if (right) { this.vx += this.speed * 7 * dt * friction; this.facing=1; }
    if (!left&&!right) this.vx *= friction < .5 ? .995 : Math.pow(.001, dt);
    this.vx=Math.max(-this.speed,Math.min(this.speed,this.vx));
  }
  jumpNow(input) {
    if (this.grounded && (input.consume('Space') || input.consume('ArrowUp') || input.consume('KeyW'))) {
      this.vy = -this.jump;
      this.grounded = false;
      return true;
    }
    return false;
  }
  draw(ctx, time=0) {
    ctx.save(); ctx.translate(this.x+this.w/2,this.y+this.h/2); ctx.scale(this.facing,1);
    ctx.fillStyle='#c58c55'; ctx.fillRect(-9,-15,18,25);
    ctx.fillStyle='#23384d'; ctx.fillRect(-11,8,8,16); ctx.fillRect(3,8,8,16);
    ctx.fillStyle='#dfb36d'; ctx.beginPath(); ctx.arc(0,-19,9,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#0b1420'; ctx.fillRect(-7,-22,14,4); ctx.fillRect(-11,-18,22,5);
    ctx.restore();
  }
}
