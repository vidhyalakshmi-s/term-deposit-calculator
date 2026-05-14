import { Frequency } from '../src/types';
import { calculateTermDeposit } from '../src/calculator';

describe('Given Happy path example scenario', () => {
  test('$10000 at 1.10% for 3 years returns $10330', () => {
    const result = calculateTermDeposit({
      principal: 10000,
      rate: 1.1,
      termInMonths: 36,
      frequency: Frequency.Term,
    });
    expect(result.finalBalance).toBe(10330);
    expect(result.interestPaid).toBe(330);
  });
});

describe('Given different frequencies', () => {
  const base = {
    principal: 10000,
    rate: 1.1,
    termInMonths: 36,
  };

  test('annual frequency returns $10334', () => {
    const result = calculateTermDeposit({ ...base, frequency: Frequency.Annual });
    expect(result.finalBalance).toBe(10334);
    expect(result.interestPaid).toBe(334);
  });

  test('quarterly frequency returns $10335', () => {
    const result = calculateTermDeposit({ ...base, frequency: Frequency.Quarterly });
    expect(result.finalBalance).toBe(10335);
    expect(result.interestPaid).toBe(335);
  });

  test('monthly frequency returns $10335', () => {
    const result = calculateTermDeposit({ ...base, frequency: Frequency.Monthly });
    expect(result.finalBalance).toBe(10335);
    expect(result.interestPaid).toBe(335);
  });

  describe('Given different terms in months', () => {
    test('6 months at term returns correct balance', () => {
      const result = calculateTermDeposit({
        principal: 10000,
        rate: 1.1,
        termInMonths: 6,
        frequency: Frequency.Term,
      });
      expect(result.finalBalance).toBe(10055);
      expect(result.interestPaid).toBe(55);
    });

    test('42 months (3.5 years) at term returns correct balance', () => {
      const result = calculateTermDeposit({
        principal: 10000,
        rate: 1.1,
        termInMonths: 42,
        frequency: Frequency.Term,
      });
      expect(result.finalBalance).toBe(10385);
      expect(result.interestPaid).toBe(385);
    });
  });

  describe('Validate Interest paid', () => {
    test('interestPaid equals finalBalance minus principal', () => {
      const result = calculateTermDeposit({
        principal: 10000,
        rate: 5,
        termInMonths: 24,
        frequency: Frequency.Monthly,
      });
      expect(result.interestPaid).toBe(result.finalBalance - 10000);
    });
  });

  describe('Edge case scenarios', () => {
    test('large principal works as expected', () => {
      const result = calculateTermDeposit({
        principal: 1000000,
        rate: 1.1,
        termInMonths: 36,
        frequency: Frequency.Term,
      });
      expect(result.finalBalance).toBe(1033000);
      expect(result.interestPaid).toBe(33000);
    });

    test('high interest rate works as expected', () => {
      const result = calculateTermDeposit({
        principal: 10000,
        rate: 10,
        termInMonths: 12,
        frequency: Frequency.Term,
      });
      expect(result.finalBalance).toBe(11000);
      expect(result.interestPaid).toBe(1000);
    });

    test('short term works as expected', () => {
      const result = calculateTermDeposit({
        principal: 10000,
        rate: 1.1,
        termInMonths: 1,
        frequency: Frequency.Term,
      });
      // A = 10000 * (1 + 0.011 * (1/12)) = 10009
      expect(result.finalBalance).toBe(10009);
      expect(result.interestPaid).toBe(9);
    });
  });
});
