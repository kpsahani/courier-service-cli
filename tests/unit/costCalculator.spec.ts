import { CostCalculator } from '../../src/services/CostCalculator';
import { Package } from '../../src/models/Package';

describe('CostCalculator', () => {
  test('calculates cost without offer', () => {
    const calc = new CostCalculator(100);
    const pkg = new Package('PKG1', 5, 5, 'NA');
    const result = calc.computeDeliveryCost(pkg);
    expect(result.deliveryCost).toBe(100 + 5 * 10 + 5 * 5);
    expect(result.discount).toBe(0);
    expect(result.totalCost).toBe(result.deliveryCost);
  });

  test('applies OFR003 for matching package', () => {
    const calc = new CostCalculator(100);
    const pkg = new Package('PKG3', 10, 100, 'OFR003');
    const result = calc.computeDeliveryCost(pkg);
    expect(result.deliveryCost).toBe(700);
    expect(result.discount).toBe(35);
    expect(result.totalCost).toBe(665);
  });

  test('invalid offer yields no discount', () => {
    const calc = new CostCalculator(100);
    const pkg = new Package('PKG1', 5, 5, 'OFR001');
    const result = calc.computeDeliveryCost(pkg);
    expect(result.discount).toBe(0);
  });
});