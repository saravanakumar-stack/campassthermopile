export class Door {
  constructor(x,y,cost=30,exit=false){this.x=x;this.y=y;this.w=34;this.h=74;this.cost=cost;this.exit=exit;this.open=false;this.progress=0;}
  activate(energy){if(energy<this.cost)return false;this.open=true;return true;}
  update(dt){this.progress+=((this.open?1:0)-this.progress)*Math.min(1,dt*4);}
  draw(ctx){ctx.fillStyle='#2c2d31';ctx.fillRect(this.x,this.y,this.w,this.h);ctx.fillStyle=this.open?'#60b99b':'#a67c3b';for(let i=0;i<4;i++){ctx.fillRect(this.x+5+i*7,this.y+7,4,this.h-14-this.progress*18);}ctx.strokeStyle='#dfbd75';ctx.lineWidth=3;ctx.strokeRect(this.x,this.y,this.w,this.h);if(!this.open){ctx.fillStyle='#f1d18a';ctx.font='12px Georgia';ctx.textAlign='center';ctx.fillText(this.cost,this.x+17,this.y-8);}}
}
