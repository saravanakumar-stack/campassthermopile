export class ThermalStorage {
  constructor(){this.energy=0;this.limit=100;}
  add(amount){this.energy=Math.min(this.limit,this.energy+amount);}
  spend(amount){if(this.energy<amount)return false;this.energy-=amount;return true;}
  fromEmbers(count){this.add(count*5);}
}
