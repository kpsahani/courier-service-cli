import { IOffer } from './IOffer';
import { OFR001 } from './OFR001';
import { OFR002 } from './OFR002';
import { OFR003 } from './OFR003';

const offersMap: Record<string, IOffer> = {
  OFR001: new OFR001(),
  OFR002: new OFR002(),
  OFR003: new OFR003(),
};

export class OfferFactory {
  static getOffer(code: string | null): IOffer | null {
    if (!code) return null;
    const c = (code || '').toUpperCase();
    return offersMap[c] ?? null;
  }
}