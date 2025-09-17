import { Package } from '../models/Package';
import { Vehicle } from '../models/Vehicle';
import PriorityQueue from 'priorityqueuejs';

export class DeliveryScheduler {
  pq: PriorityQueue<Vehicle>;

  constructor(vehicles: Vehicle[]) {
    this.pq = new PriorityQueue<Vehicle>((a, b) => b.availableAt - a.availableAt);
    vehicles.forEach((v) => this.pq.enq(v));
  }

  estimate(packages: Package[]): void {
    const remaining = [...packages];

    while (remaining.length > 0) {
      if (this.pq.isEmpty()) break;

      const vehicle = this.pq.deq();
      const bestShipment = this.findBestShipment(vehicle.maxCarryWeight, remaining);

      if (!bestShipment || bestShipment.length === 0) {
        const tooHeavy = remaining.filter((p) => p.weight > vehicle.maxCarryWeight);
        if (tooHeavy.length > 0) {
          for (const p of tooHeavy) {
            p.estimatedDeliveryTime = -1;
            const idx = remaining.indexOf(p);
            if (idx >= 0) remaining.splice(idx, 1);
          }
          this.pq.enq(vehicle);
          continue;
        }
        break;
      }
      
      const maxDistance = Math.max(...bestShipment.map((p) => p.distance));
      const tripTime = maxDistance / vehicle.maxSpeed;
      const deliverAt = vehicle.availableAt + tripTime;
      for (const p of bestShipment) {
        p.estimatedDeliveryTime = Number(deliverAt.toFixed(2));
        const idx = remaining.indexOf(p);
        if (idx >= 0) remaining.splice(idx, 1);
      }
      vehicle.availableAt = vehicle.availableAt + 2 * tripTime;
      this.pq.enq(vehicle);
    }
  }

  private findBestShipment(capacity: number, candidates: Package[]): Package[] | null {
    const n = candidates.length;
    for (let k = n; k >= 1; k--) {
      const combs = this.combinations(candidates, k);
      let best: Package[] | null = null;
      let bestWeight = -1;
      let bestMaxDistance = -1;
      for (const comb of combs) {
        const totalWeight = comb.reduce((s, p) => s + p.weight, 0);
        if (totalWeight <= capacity) {
          if (best === null) {
            best = comb;
            bestWeight = totalWeight;
            bestMaxDistance = Math.max(...comb.map((p) => p.distance));
          } else {
            if (totalWeight > bestWeight) {
              best = comb;
              bestWeight = totalWeight;
              bestMaxDistance = Math.max(...comb.map((p) => p.distance));
            } else if (totalWeight === bestWeight) {
              const maxD = Math.max(...comb.map((p) => p.distance));
              if (maxD > bestMaxDistance) {
                best = comb;
                bestMaxDistance = maxD;
              }
            }
          }
        }
      }
      if (best) {
        return best;
      }
    }
    return null;
  }

  private combinations<T>(arr: T[], k: number): T[][] {
    const res: T[][] = [];
    const n = arr.length;
    const stk: number[] = [];
    const backtrack = (start: number) => {
      if (stk.length === k) {
        res.push(stk.map((i) => arr[i]));
        return;
      }
      for (let i = start; i < n; i++) {
        stk.push(i);
        backtrack(i + 1);
        stk.pop();
      }
    };
    backtrack(0);
    return res;
  }
}