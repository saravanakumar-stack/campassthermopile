export class FrictionControl {
  constructor(x,y){this.x=x;this.y=y;this.w=30;this.h=30;this.zero=false;}
  toggle(){this.zero=!this.zero;}
  draw(ctx){ctx.fillStyle='#5b4938';ctx.fillRect(this.x,this.y,this.w,this.h);ctx.fillStyle=this.zero?'#63c4dc':'#d69b4f';ctx.beginPath();ctx.arc(this.x+15,this.y+15,9,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#f1d18a';ctx.strokeRect(this.x,this.y,this.w,this.h);}
}
