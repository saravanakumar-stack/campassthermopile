const fs=require('fs');
const files=['src/main.js','src/game.js','src/player.js','src/physics.js','src/collision.js','src/levels.js','src/thermal.js','src/doors.js','src/friction.js','src/storms.js'];
let failed=false;
for(const file of files){if(!fs.existsSync(file)){console.error('Missing '+file);failed=true;}}
const levels=fs.readFileSync('src/levels.js','utf8');
for(const name of ['LEVEL1','LEVEL2','LEVEL3'])if(!levels.includes(name)){console.error('Missing '+name);failed=true;}
console.log(failed?'TEST FAILURE':'CORE PROJECT TESTS PASSED');process.exit(failed?1:0);
