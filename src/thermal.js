export class ThermalStorage {
  constructor(){this.energy=0;this.limit=100;}
  add(amount){this.energy=Math.min(this.limit,this.energy+amount);}
  spend(amount){if(this.energy<amount)return false;this.energy-=amount;return true;}
  fromEmbers(count){this.add(count*5);}
  interact(machine){
    if (machine.cooldown > 0) return;
    machine.active = true;
    machine.cooldown = 1.5;
    this.add(machine.harvest);
  }
}
