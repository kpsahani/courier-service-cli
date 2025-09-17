import fs from 'fs';
import { parseInput } from '../utils/parser';
import { CostCalculator } from '../services/CostCalculator';
import { DeliveryScheduler } from '../services/DeliveryScheduler';
import { Vehicle } from '../models/Vehicle';

async function readStdin(): Promise<string> {
  if (process.stdin.isTTY) {
    try {
      return fs.readFileSync('input.txt', 'utf8');
    } catch {
      throw new Error('No input provided. Pipe input or put input.txt in project root.');
    }
  }
  return new Promise((resolve) => {
    let data = '';
    process.stdin.on('data', (chunk) => (data += chunk));
    process.stdin.on('end', () => resolve(data));
  });
}

export async function main() {
  try {
    const raw = await readStdin();
    const parsed = parseInput(raw);

    const calc = new CostCalculator(parsed.baseDeliveryCost);
    parsed.packages.forEach((pkg) => calc.computeDeliveryCost(pkg));

    if (parsed.vehicleCount && parsed.maxSpeed && parsed.maxCarriableWeight) {
      const vehicles: Vehicle[] = [];
      for (let i = 0; i < parsed.vehicleCount; i++) {
        vehicles.push(new Vehicle(`V${i + 1}`, parsed.maxCarriableWeight, parsed.maxSpeed));
      }
      const scheduler = new DeliveryScheduler(vehicles);
      scheduler.estimate(parsed.packages);
    }

    for (const pkg of parsed.packages) {
      const timePart = pkg.estimatedDeliveryTime !== null && pkg.estimatedDeliveryTime !== undefined ? ` ${pkg.estimatedDeliveryTime}` : '';
      console.log(`${pkg.id} ${pkg.discount} ${pkg.totalCost} ${timePart}`);
      // console.log({ id: pkg.id, discount: pkg.discount, totalCost: pkg.totalCost, estimatedDeliveryTime: timePart || 'NA' });
    }
  } catch (err) {
    console.error('Error:', err instanceof Error ? err.message : err);
    process.exit(1);
  }
}