import { CalculatorInput, Frequency } from '../src/types';
import { calculateTermDeposit } from '../src/calculator';

describe('Given Happy path example scenario', () => {
  test('$10000 at 1.10% for 3 years returns $10330', () => {
    const result = calculateTermDeposit({
      principal: 10000,
      rate: 1.1,
      termInMonths: 36,
      frequency: Frequency.Term
    });
    expect(result.finalBalance).toBe(10330);
    expect(result.interestPaid).toBe(330);
  });
});