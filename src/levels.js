export function drawSeaChart(ctx, w, h, theme = 'attic') {
  const navy = theme === 'storm' ? '#080d20' : theme === 'friction' ? '#102a38' : '#0d2637';
  ctx.fillStyle = navy;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = '#c69d61';
  ctx.lineWidth = 1;
  for (let x = -120; x < w + 120; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 70, h * .22, x - 35, h * .65, x + 45, h); ctx.stroke();
  }
  for (let y = 30; y < h; y += 70) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(w * .5, y + 35, w, y - 10); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(199,160,96,.08)';
  ctx.beginPath(); ctx.arc(w * .82, h * .22, 95, 0, Math.PI * 2); ctx.fill();
}

export const LEVEL1 = {
  name: "Cartographer's Attic", difficulty:'Easy', theme:'attic', spawn:{x:55,y:420},
  platforms:[
    {x:0,y:500,w:960,h:40},{x:150,y:420,w:180,h:18},{x:390,y:350,w:150,h:18},{x:610,y:280,w:170,h:18},{x:805,y:210,w:155,h:18}
  ],
  embers:[{x:230,y:390},{x:440,y:320},{x:680,y:250}],
  thermopiles:[{x:330,y:306,harvest:35}],
  doors:[{x:870,y:426,cost:35,exit:true}],
  friction:[{x:120,y:390}],
  storms:[], tutorial:true
};
