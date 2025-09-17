import { Package } from '../models/Package';

export function parseInput(input: string): {
  baseDeliveryCost: number;
  packages: Package[];
  vehicleCount?: number;
  maxSpeed?: number;
  maxCarriableWeight?: number;
} {
  const lines = input.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
  if (lines.length < 2) throw new Error('Insufficient input lines.');

  const first = lines[0].split(' ').filter(Boolean);
  if (first.length < 2) throw new Error('First line must contain baseDeliveryCost and no_of_packages');
  
  const baseDeliveryCost = Number(first[0]);
  const noOfPackages = Number(first[1]);
  const packages: Package[] = [];
  
  for (let i = 1; i <= noOfPackages; i++) {
    if (!lines[i]) throw new Error('Package lines missing.');
    const parts = lines[i].split(' ').filter(Boolean);
    const [id, weightStr, distanceStr, offerCode] = parts;
    packages.push(new Package(id, Number(weightStr), Number(distanceStr), offerCode ?? 'NA'));
  }

  /***
   * Extract optional vehicleCount, maxSpeed, and maxCarriableWeight from 
   * the last line of input, if present. 
   */
  let vehicleCount: number | undefined;
  let maxSpeed: number | undefined;
  let maxCarriableWeight: number | undefined;
  
  if (lines.length > 1 + noOfPackages) {
    const last = lines[1 + noOfPackages].split(' ').filter(Boolean);
    if (last.length >= 3) {
      vehicleCount = Number(last[0]);
      maxSpeed = Number(last[1]);
      maxCarriableWeight = Number(last[2]);
    }
  }
  return { baseDeliveryCost, packages, vehicleCount, maxSpeed, maxCarriableWeight };
}