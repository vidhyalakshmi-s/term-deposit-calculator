import { formatCurrency, formatTerm } from '../src/formatter';

describe('formatCurrency', () => {
  test('formats whole dollar amount correctly', () => {
    expect(formatCurrency(10330)).toBe('$10,330');
  });

  test('formats small amount correctly', () => {
    expect(formatCurrency(330)).toBe('$330');
  });

  test('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0');
  });
});

describe('formatTerm', () => {
  test('formats whole years correctly', () => {
    expect(formatTerm(36)).toBe('3 years');
  });

  test('formats months only correctly', () => {
    expect(formatTerm(6)).toBe('6 months');
  });

  test('formats years and months correctly', () => {
    expect(formatTerm(42)).toBe('3 years 6 months');
  });
});
