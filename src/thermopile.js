export class Thermopile {
  constructor(x,y,harvest=20){this.x=x;this.y=y;this.w=42;this.h=44;this.harvest=harvest;this.angle=0;this.active=false;this.cooldown=0;}
  update(dt){this.angle+=dt*(this.active?2.8:1.2);this.cooldown=Math.max(0,this.cooldown-dt);}
  interact(player,energy){if(this.cooldown>0||player.x+player.w<this.x-24||player.x>this.x+this.w+24||player.y+player.h<this.y-12||player.y>this.y+this.h+12)return energy;this.active=true;this.cooldown=1.5;return energy+this.harvest;}
  draw(ctx){ctx.save();ctx.translate(this.x+21,this.y+22);ctx.fillStyle='#503a26';ctx.fillRect(-21,10,42,12);ctx.fillStyle='#b68b48';ctx.beginPath();ctx.arc(0,-2,17,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#4e351d';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-2,12,0,Math.PI*2);ctx.stroke();ctx.rotate(this.angle);ctx.fillStyle='#f4cf72';ctx.fillRect(-2,-15,4,30);ctx.fillStyle='#59b7d1';ctx.beginPath();ctx.arc(0,-15,4,0,Math.PI*2);ctx.fill();ctx.restore();}
}
