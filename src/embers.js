export class Ember {
  constructor(x,y){this.x=x;this.y=y;this.w=16;this.h=16;this.collected=false;}
  draw(ctx,time){if(this.collected)return;const pulse=1+Math.sin(time*5+this.x)*.15;ctx.save();ctx.translate(this.x+8,this.y+8);ctx.scale(pulse,pulse);ctx.fillStyle='#ff9d31';ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(7,2);ctx.lineTo(2,9);ctx.lineTo(-6,5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff2a8';ctx.fillRect(-2,-3,4,7);ctx.restore();}
}
