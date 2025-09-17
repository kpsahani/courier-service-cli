import { IOffer } from './IOffer';
import { Package } from '../models/Package';

export class OFR003 implements IOffer {
  code = 'OFR003';
  discountPercent = 5;
  isApplicable(pkg: Package): boolean {
    return pkg.weight >= 10 && pkg.weight <= 150 && pkg.distance >= 50 && pkg.distance <= 250;
  }
  calculateDiscount(deliveryCost: number): number {
    return (deliveryCost * this.discountPercent) / 100;
  }
}