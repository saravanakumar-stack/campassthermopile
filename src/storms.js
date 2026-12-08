export class Storm {
  constructor(x,y,w=70,h=120,speed=35,dir=1){this.x=x;this.y=y;this.w=w;this.h=h;this.speed=speed;this.dir=dir;this.phase=0;}
  update(dt,time){this.phase+=dt;this.x+=this.speed*this.dir*dt;if(this.dir>0&&this.x>960-this.w)this.dir=-1;if(this.dir<0&&this.x<120)this.dir=1;}
  draw(ctx,time){ctx.save();ctx.globalAlpha=.22;ctx.fillStyle='#80a0ca';ctx.fillRect(this.x,this.y,this.w,this.h);ctx.globalAlpha=1;ctx.strokeStyle='#d5e4ff';ctx.lineWidth=2;for(let i=0;i<4;i++){let sy=this.y+15+i*24;ctx.beginPath();ctx.moveTo(this.x+20+i*10,sy);ctx.lineTo(this.x+12+i*10,sy+18);ctx.lineTo(this.x+24+i*8,sy+18);ctx.stroke();}ctx.restore();}
}
