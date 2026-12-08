export class AudioManager {
  constructor(){this.ctx=null;this.muted=false;}
  tone(freq=440,duration=.08,type='sine',gain=.03){if(this.muted)return;try{this.ctx ||= new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator();const g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.value=gain;o.connect(g);g.connect(this.ctx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.stop(this.ctx.currentTime+duration);}catch(e){}}
  collect(){this.tone(660,.09,'triangle');} door(){this.tone(180,.18,'square',.04);} damage(){this.tone(90,.25,'sawtooth',.05);}
}
