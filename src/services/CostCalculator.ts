import { Package } from '../models/Package';
import { OfferFactory } from '../offers/OfferFactory';

export class CostCalculator {
  baseDeliveryCost: number;

  constructor(baseDeliveryCost: number) {
    this.baseDeliveryCost = baseDeliveryCost;
  }

  computeDeliveryCost(pkg: Package): { deliveryCost: number; discount: number; totalCost: number } {
    const deliveryCost = this.baseDeliveryCost + pkg.weight * 10 + pkg.distance * 5;
    const offer = OfferFactory.getOffer(pkg.offerCode as string);
    let discount = 0;
    if (offer && offer.isApplicable(pkg)) {
      discount = offer.calculateDiscount(deliveryCost, pkg);
    }
    const totalCost = deliveryCost - discount;
    pkg.discount = Math.round(discount);
    pkg.totalCost = Math.round(totalCost);
    return { deliveryCost, discount: Math.round(discount), totalCost: Math.round(totalCost) };
  }
}