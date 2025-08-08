export default class AppData {
  constructor() {
    this.asset = [];
  }

  addFood(price, weight, power) {
    this.asset.push({
      price: Number.parseInt(price, 10),
      weight: Number.parseInt(weight, 10),
      power: Number.parseInt(power, 10),
    });
  }

  getTotalPrice() {
    return this.asset.reduce((total, current) => {
      return total + current.price;
    }, 0);
  }

  getTotalWeight() {
    return this.asset.reduce((total, current) => {
      return total + current.weight;
    }, 0);
  }

  getTotalPower() {
    return this.asset.reduce((total, current) => {
      return total + current.power;
    }, 0);
  }

  getTotalStorageCosts() {
    // storage costs of all assets
    return (
      this.getTotalPrice() * 0.1 +
      this.getTotalWeight() * 4 +
      this.getTotalPower() * 0.8
    );
  }
}
