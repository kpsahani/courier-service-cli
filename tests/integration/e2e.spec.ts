import { parseInput } from '../../src/utils/parser';
import { CostCalculator } from '../../src/services/CostCalculator';
import { DeliveryScheduler } from '../../src/services/DeliveryScheduler';
import { Vehicle } from '../../src/models/Vehicle';
import { Package } from '../../src/models/Package';

test('end-to-end sample input', () => {
  const input = `100 3
PKG1 5 5 OFR001
PKG2 15 5 OFR002
PKG3 10 100 OFR003
2 70 200`;
  const { baseDeliveryCost, packages, vehicleCount, maxSpeed, maxCarriableWeight } = parseInput(input);
  const calc = new CostCalculator(baseDeliveryCost);
  packages.forEach((p) => calc.computeDeliveryCost(p));
  const vehicles: Vehicle[] = [];
  for (let i = 0; i < (vehicleCount ?? 0); i++) vehicles.push(new Vehicle(`V${i + 1}`, maxCarriableWeight ?? 0, maxSpeed ?? 0));
  const scheduler = new DeliveryScheduler(vehicles);
  scheduler.estimate(packages);
  const pkg3 = packages.find((p) => p.id === 'PKG3') as Package;
  expect(pkg3.discount).toBe(35);
  expect(pkg3.totalCost).toBe(665);
});