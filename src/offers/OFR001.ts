import { IOffer } from './IOffer';
import { Package } from '../models/Package';

export class OFR001 implements IOffer {
  code = 'OFR001';
  discountPercent = 10;
  isApplicable(pkg: Package): boolean {
    return pkg.weight >= 70 && pkg.weight <= 200 && pkg.distance >= 0 && pkg.distance <= 199;
  }
  calculateDiscount(deliveryCost: number): number {
    return (deliveryCost * this.discountPercent) / 100;
  }
}