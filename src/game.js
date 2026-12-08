import { drawSeaChart, LEVEL1, LEVEL2, LEVEL3 } from './levels.js';
import { Input } from './input.js';
import { Player } from './player.js';
import { applyGravity } from './physics.js';
import { resolvePlatforms, drawPlatform, overlaps } from './collision.js';
import { Ember } from './embers.js';
import { Thermopile } from './thermopile.js';
import { ThermalStorage } from './thermal.js';
import { Door } from './doors.js';
import { FrictionControl } from './friction.js';
import { Storm } from './storms.js';

export class Game {
  constructor(canvas){
    this.canvas=canvas;this.ctx=canvas.getContext('2d');this.input=new Input();this.state='menu';this.last=0;this.acc=0;this.time=0;this.levelIndex=0;
    this.unlocked=Number(localStorage.getItem('ct-unlocked')||1);this.completed=JSON.parse(localStorage.getItem('ct-completed')||'[false,false,false]');this.sound=true;
    this.buttons=[];this.touch={left:false,right:false,jump:false,interact:false,friction:false};this.particles=[];
    this.levels=[LEVEL1,LEVEL2,LEVEL3];this.bindEvents();
  }
  start(){requestAnimationFrame(t=>this.loop(t));}
  loop(t){const dt=Math.min((t-this.last)/1000||0,.033);this.last=t;this.acc+=dt;while(this.acc>=1/60){this.update(1/60);this.acc-=1/60;}this.render();requestAnimationFrame(x=>this.loop(x));}
  bindEvents(){
    this.canvas.addEventListener('click',e=>this.handleClick(e));
    this.canvas.addEventListener('pointerdown',e=>this.handlePointer(e,true));
    window.addEventListener('pointerup',()=>{Object.keys(this.touch).forEach(k=>this.touch[k]=false);});
  }
  point(e){const r=this.canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*960/r.width,y:(e.clientY-r.top)*540/r.height};}
  handleClick(e){const p=this.point(e);for(const b of this.buttons){if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h)b.fn();}}
  handlePointer(e,on){const p=this.point(e);if(this.state==='play')for(const b of this.touchButtons||[])if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h)this.touch[b.key]=on;}
  loadLevel(i){
    this.levelIndex=i;const d=this.levels[i];this.player=new Player(d.spawn.x,d.spawn.y);this.storage=new ThermalStorage();this.embers=d.embers.map(e=>new Ember(e.x,e.y));this.thermopiles=d.thermopiles.map(t=>new Thermopile(t.x,t.y,t.harvest));this.doors=d.doors.map(v=>new Door(v.x,v.y,v.cost,v.exit));this.controls=d.friction.map(v=>new FrictionControl(v.x,v.y));this.storms=d.storms.map(v=>new Storm(v.x,v.y,v.w,v.h,v.speed,v.dir));
    this.platforms=d.platforms.map(p=>({...p,baseX:p.x,baseY:p.y,moveX:0,moveY:0}));this.zeroFriction=false;this.health=100;this.emberCount=0;this.levelTime=0;this.invulnerable=0;this.state='play';this.buttons=[];
  }
  update(dt){
    this.time+=dt;if(this.input.consume('Escape')){if(this.state==='play')this.state='pause';else if(this.state==='pause')this.state='play';}
    if(this.state==='play')this.updatePlay(dt);
  }
  updatePlay(dt){
    this.levelTime+=dt;this.invulnerable=Math.max(0,this.invulnerable-dt);const p=this.player;
    p.move(this.input,dt,this.zeroFriction?.18:1);if(this.touch.left)p.vx-=190*dt;if(this.touch.right)p.vx+=190*dt;
    if(this.touch.jump&&p.grounded){p.vy=-p.jump;p.grounded=false;}p.jumpNow(this.input);
    applyGravity(p,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;
    this.updatePlatforms(dt);resolvePlatforms(p,this.platforms);
    p.x=Math.max(0,Math.min(960-p.w,p.x));if(p.y>560)this.damage(100,true);
    for(const e of this.embers)if(!e.collected&&overlaps(p,e)){e.collected=true;this.emberCount++;this.storage.fromEmbers(1);this.burst(e.x,e.y,'ember');}
    for(const m of this.thermopiles){m.update(dt);if(this.input.consume('KeyE')||this.touch.interact){this.touch.interact=false;if(overlaps(p,{x:m.x-24,y:m.y-20,w:m.w+48,h:m.h+40}))this.storage.interact(m);}}
    if((this.input.consume('KeyF')||this.touch.friction)&&this.controls.length){for(const c of this.controls)if(Math.abs(p.x-c.x)<55&&Math.abs(p.y-c.y)<55){c.toggle();this.zeroFriction=c.zero;}}
    for(const d of this.doors){d.update(dt);const near=overlaps(p,{x:d.x-25,y:d.y,w:d.w+50,h:d.h});if(near&&(this.input.consume('KeyE')||this.touch.interact)){if(!d.open&&this.storage.spend(d.cost)){d.activate(this.storage.energy+d.cost);d.open=true;this.burst(d.x+d.w/2,d.y,'energy');}else if(!d.open)this.flash='Door needs '+d.cost+' energy';}if(d.open&&d.exit&&near){this.completeLevel();}}
    for(const s of this.storms){s.update(dt,this.time);if(overlaps(p,s))this.damage(18,false);}
    this.particles.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt});this.particles=this.particles.filter(q=>q.life>0);
  }
  updatePlatforms(dt){for(let i=0;i<this.platforms.length;i++){const p=this.platforms[i];if(i>0&&this.levelIndex>0){p.moveY=Math.sin(this.time*(.7+i*.12)+i)*((this.levelIndex===2&&i%2===0)?28:18);p.moveX=(this.levelIndex===2&&i%3===0)?Math.sin(this.time*.8+i)*35:0;p.x=p.baseX+p.moveX;p.y=p.baseY+p.moveY;}else{p.moveX=0;p.moveY=0;p.x=p.baseX;p.y=p.baseY;}}}
  damage(amount,fall){if(this.invulnerable>0&&!fall)return;this.health-=amount;this.invulnerable=fall?0:.9;if(fall||this.health<=0)this.respawnOrLose();}
  respawnOrLose(){if(this.health<=0){this.state='lose';this.buttons=[];}else{const d=this.levels[this.levelIndex];this.player.x=d.spawn.x;this.player.y=d.spawn.y;this.player.vx=0;this.player.vy=0;}}
  burst(x,y,type){for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2;this.particles.push({x,y,vx:Math.cos(a)*(40+Math.random()*80),vy:Math.sin(a)*(40+Math.random()*80),life:.5+Math.random(),color:type==='ember'?'#ffad45':'#62cbdc'});}}
  completeLevel(){this.completed[this.levelIndex]=true;localStorage.setItem('ct-completed',JSON.stringify(this.completed));this.unlocked=Math.max(this.unlocked,Math.min(3,this.levelIndex+2));localStorage.setItem('ct-unlocked',this.unlocked);this.state='win';}
  constrainPlayer(player){player.x=Math.max(0,Math.min(this.canvas.width-player.w,player.x));}
  render(){const c=this.ctx;c.clearRect(0,0,960,540);drawSeaChart(c,960,540,this.levels[this.levelIndex]?.theme||'attic');if(this.state==='menu')this.renderMenu();else if(this.state==='levelselect')this.renderLevels();else if(this.state==='instructions')this.renderInstructions();else if(this.state==='play'||this.state==='pause'){this.renderGame();if(this.state==='pause')this.renderPause();}else if(this.state==='win')this.renderWin();else if(this.state==='lose')this.renderLose();}
  button(x,y,w,h,text,fn,color='#c99a54'){this.buttons.push({x,y,w,h,fn});const c=this.ctx;c.fillStyle=color;c.fillRect(x,y,w,h);c.fillStyle='#08111d';c.fillRect(x+5,y+5,w-10,h-10);c.fillStyle='#efd17f';c.font='18px Georgia';c.textAlign='center';c.fillText(text,x+w/2,y+h/2+6);}
  title(text,y,size=54){const c=this.ctx;c.textAlign='center';c.fillStyle='#efd17f';c.font=`bold ${size}px Georgia`;c.fillText(text,480,y);}
  renderMenu(){this.buttons=[];this.title('COMPASS THERMOPILE',110,54);this.ctx.fillStyle='#aebdca';this.ctx.font='16px Georgia';this.ctx.fillText('Harvest heat. Bend the compass. Escape the storm.',480,150);this.button(380,210,200,46,'PLAY',()=>this.loadLevel(0));this.button(380,270,200,46,'LEVEL SELECT',()=>this.state='levelselect');this.button(380,330,200,46,'INSTRUCTIONS',()=>this.state='instructions');this.button(380,390,200,46,this.sound?'SOUND: ON':'SOUND: OFF',()=>this.sound=!this.sound);}
  renderLevels(){this.buttons=[];this.title('CHART ROOM',100,42);['CARTOGRAPHER\'S ATTIC','FRICTION CHAMBERS','THE DECLINATION STORM'].forEach((n,i)=>{const unlocked=i+1<=this.unlocked;this.button(120+i*280,190,220,90,unlocked?n:'LOCKED',()=>{if(unlocked)this.loadLevel(i)},unlocked?'#c99a54':'#5b6070');this.ctx.fillStyle='#d7bc82';this.ctx.font='14px Georgia';this.ctx.fillText(['Easy','Medium','Hard'][i],230+i*280,300);});this.button(380,360,200,44,'BACK',()=>this.state='menu');}
  renderInstructions(){this.buttons=[];this.title('FIELD MANUAL',100,42);const lines=['A / D or arrows — move','SPACE / W / arrows — jump','E — thermopile and doors','F — toggle friction near a control','Collect embers, harvest energy, and open the exit.','ESC — pause'];this.ctx.font='20px Georgia';this.ctx.fillStyle='#ead7a8';lines.forEach((v,i)=>this.ctx.fillText(v,480,170+i*38));this.button(380,430,200,44,'BACK',()=>this.state='menu');}
  renderGame(){const c=this.ctx;drawSeaChart(c,960,540,this.levels[this.levelIndex].theme);for(const p of this.platforms)drawPlatform(c,p);for(const e of this.embers)e.draw(c,this.time);for(const m of this.thermopiles)m.draw(c);for(const d of this.doors)d.draw(c);for(const f of this.controls)f.draw(c);for(const s of this.storms)s.draw(c,this.time);for(const q of this.particles){c.globalAlpha=q.life;c.fillStyle=q.color;c.fillRect(q.x,q.y,4,4);}c.globalAlpha=1;this.player.draw(c,this.time);this.renderHud();this.renderTouch();}
  renderHud(){const c=this.ctx;c.fillStyle='rgba(7,16,28,.88)';c.fillRect(0,0,960,62);c.fillStyle='#efd17f';c.font='16px Georgia';c.textAlign='left';c.fillText(this.levels[this.levelIndex].name,20,25);c.fillText('Embers '+this.emberCount,20,48);c.fillText('FRICTION '+(this.zeroFriction?'ZERO':'HIGH'),760,25);c.fillStyle='#6c1f25';c.fillRect(160,38,160,10);c.fillStyle='#64bda3';c.fillRect(160,38,160*this.health/100,10);c.fillStyle='#2f80a0';c.fillRect(340,38,160,this.storage.energy/100*10);c.strokeStyle='#d8b66f';c.strokeRect(340,38,160,10);c.fillStyle='#efd17f';c.fillText('ENERGY '+this.storage.energy,340,30);c.fillText('TIME '+Math.floor(this.levelTime)+'s',670,48);if(this.levels[this.levelIndex].tutorial){c.fillStyle='rgba(8,17,29,.75)';c.fillRect(300,72,360,66);c.textAlign='center';c.fillStyle='#fff0b5';c.font='14px Georgia';c.fillText('Move A/D • Jump SPACE • Collect embers',480,94);c.fillText('Near a thermopile press E • Press E at doors',480,116);}}
  renderTouch(){if(!matchMedia('(pointer: coarse)').matches)return;this.touchButtons=[{x:18,y:430,w:72,h:72,key:'left'},{x:96,y:430,w:72,h:72,key:'right'},{x:870,y:430,w:72,h:72,key:'jump'},{x:790,y:430,w:72,h:72,key:'interact'}];const c=this.ctx;for(const b of this.touchButtons){c.fillStyle='rgba(220,190,120,.25)';c.fillRect(b.x,b.y,b.w,b.h);c.strokeStyle='#dfbf78';c.strokeRect(b.x,b.y,b.w,b.h);c.fillStyle='#fff1be';c.font='18px Georgia';c.textAlign='center';c.fillText({left:'◀',right:'▶',jump:'▲',interact:'E'}[b.key],b.x+b.w/2,b.y+45);}}
  renderPause(){this.ctx.fillStyle='rgba(2,8,16,.82)';this.ctx.fillRect(0,0,960,540);this.buttons=[];this.title('PAUSED',150,48);this.button(380,220,200,46,'RESUME',()=>this.state='play');this.button(380,280,200,46,'RESTART',()=>this.loadLevel(this.levelIndex));this.button(380,340,200,46,'MAIN MENU',()=>this.state='menu');}
  renderWin(){this.buttons=[];this.ctx.fillStyle='rgba(7,16,28,.92)';this.ctx.fillRect(0,0,960,540);this.title('LEVEL COMPLETED',150,48);this.ctx.textAlign='center';this.ctx.fillStyle='#efd17f';this.ctx.font='20px Georgia';this.ctx.fillText('Energy stored: '+this.storage.energy,480,220);this.ctx.fillText('Time: '+Math.floor(this.levelTime)+' seconds',480,260);this.button(380,320,200,46,this.levelIndex<2?'CONTINUE':'VIEW CHART',()=>{if(this.levelIndex<2)this.loadLevel(this.levelIndex+1);else this.state='levelselect'});this.button(380,380,200,46,'MAIN MENU',()=>this.state='menu');}
  renderLose(){this.buttons=[];this.ctx.fillStyle='rgba(20,7,12,.94)';this.ctx.fillRect(0,0,960,540);this.title('GAME OVER',170,52);this.button(380,260,200,46,'RETRY',()=>this.loadLevel(this.levelIndex));this.button(380,320,200,46,'MAIN MENU',()=>this.state='menu');}
}
