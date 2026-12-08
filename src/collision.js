export function overlaps(a, b) { return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y; }
export function resolvePlatforms(player, platforms) {
  player.grounded=false;
  for (const p of platforms) {
    if (!overlaps(player,p)) continue;
    const prevBottom=player.y+player.h-player.vy/60;
    if (player.vy>=0 && prevBottom<=p.y+10) {
      player.y=p.y-player.h; player.vy=0; player.grounded=true;
    } else if (player.vy<0 && player.y+player.h/2>p.y+p.h) {
      player.y=p.y+p.h; player.vy=0;
    } else if (player.x+player.w/2<p.x+p.w/2) {
      player.x=p.x-player.w; player.vx=0;
    } else { player.x=p.x+p.w; player.vx=0; }
  }
}
export function drawPlatform(ctx,p) {
  ctx.fillStyle='#4b3828'; ctx.fillRect(p.x,p.y,p.w,p.h);
  ctx.fillStyle='#b78a4f'; ctx.fillRect(p.x,p.y,p.w,6);
  ctx.fillStyle='#211c19';
  for(let x=p.x+12;x<p.x+p.w;x+=32){ctx.fillRect(x,p.y+9,3,p.h-9);}
}
