import { IOffer } from './IOffer';
import { Package } from '../models/Package';

export class OFR002 implements IOffer {
  code = 'OFR002';
  discountPercent = 7;
  isApplicable(pkg: Package): boolean {
    return pkg.weight >= 100 && pkg.weight <= 250 && pkg.distance >= 50 && pkg.distance <= 150;
  }
  calculateDiscount(deliveryCost: number): number {
    return (deliveryCost * this.discountPercent) / 100;
  }
}