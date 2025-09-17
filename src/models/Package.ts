export type OfferCode = string | 'NA';

export class Package {
  id: string;
  weight: number;
  distance: number;
  offerCode: OfferCode;
  discount: number = 0;
  totalCost: number = 0;
  estimatedDeliveryTime: number | null = null;

  constructor(id: string, weight: number, distance: number, offerCode: OfferCode) {
    this.id = id;
    this.weight = weight;
    this.distance = distance;
    this.offerCode = offerCode || 'NA';
  }
}