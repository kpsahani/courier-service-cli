import { DeliveryScheduler } from '../../src/services/DeliveryScheduler';
import { Vehicle } from '../../src/models/Vehicle';
import { Package } from '../../src/models/Package';

describe('DeliveryScheduler', () => {
  test('assigns estimated times for a simple case', () => {
    const packages = [
      new Package('PKG1', 50, 30, 'NA'),
      new Package('PKG2', 75, 125, 'NA'),
      new Package('PKG3', 175, 100, 'NA'),
      new Package('PKG4', 110, 60, 'NA'),
      new Package('PKG5', 155, 95, 'NA')
    ];
    const vehicles = [new Vehicle('V1', 200, 70), new Vehicle('V2', 200, 70)];
    const scheduler = new DeliveryScheduler(vehicles);
    scheduler.estimate(packages);
    for (const p of packages) {
      expect(p.estimatedDeliveryTime).not.toBeNull();
      expect(typeof p.estimatedDeliveryTime).toBe('number');
    }
  });
});