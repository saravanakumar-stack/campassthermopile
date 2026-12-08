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
export const LEVEL2 = {
  name:'Friction Chambers', difficulty:'Medium', theme:'friction', spawn:{x:45,y:420},
  platforms:[{x:0,y:500,w:960,h:40},{x:120,y:430,w:140,h:18},{x:330,y:370,w:150,h:18},{x:540,y:310,w:140,h:18},{x:750,y:250,w:170,h:18}],
  embers:[{x:170,y:400},{x:380,y:340},{x:590,y:280},{x:815,y:220}],
  thermopiles:[{x:260,y:386,harvest:30},{x:630,y:266,harvest:30}],doors:[{x:520,y:436,cost:45},{x:890,y:176,cost:60,exit:true}],
  friction:[{x:420,y:340},{x:700,y:220}],storms:[{x:200,y:150,w:75,h:330,speed:42,dir:1}],tutorial:false
};
export const LEVEL3 = {
  name:'The Declination Storm', difficulty:'Hard', theme:'storm', spawn:{x:35,y:420},
  platforms:[{x:0,y:500,w:960,h:40},{x:110,y:420,w:120,h:16},{x:280,y:350,w:120,h:16},{x:450,y:280,w:110,h:16},{x:620,y:340,w:120,h:16},{x:790,y:220,w:170,h:16}],
  embers:[{x:145,y:390},{x:490,y:250},{x:830,y:190}],thermopiles:[{x:210,y:376,harvest:25},{x:510,y:236,harvest:25},{x:730,y:296,harvest:25}],
  doors:[{x:410,y:426,cost:40},{x:680,y:266,cost:40},{x:900,y:146,cost:60,exit:true}],friction:[{x:350,y:320},{x:680,y:310}],
  storms:[{x:150,y:80,w:90,h:420,speed:70,dir:1},{x:600,y:50,w:70,h:450,speed:55,dir:-1}],tutorial:false
};
