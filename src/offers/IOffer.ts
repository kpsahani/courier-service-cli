import { Package } from '../models/Package';

export interface IOffer {
  code: string;
  discountPercent: number;
  isApplicable(pkg: Package): boolean;
  calculateDiscount(deliveryCost: number, pkg: Package): number;
}