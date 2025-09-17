export class Vehicle {
  id: string;
  maxCarryWeight: number;
  maxSpeed: number;
  availableAt: number;
  constructor(id: string, maxCarryWeight: number, maxSpeed: number) {
    this.id = id;
    this.maxCarryWeight = maxCarryWeight;
    this.maxSpeed = maxSpeed;
    this.availableAt = 0;
  }
}