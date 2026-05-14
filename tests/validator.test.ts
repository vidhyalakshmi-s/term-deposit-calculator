import { Frequency } from '../src/types';
import { validateInput } from '../src/validator';

describe('Given invalid principal', () => {
  const valid = {
    principal: 10000,
    rate: 1.1,
    termInMonths: 36,
    frequency: Frequency.Annual,
  };

  test('throws when principal is zero', () => {
    expect(() => validateInput({ ...valid, principal: 0 })).toThrow(
      'Deposit must be a positive number'
    );
  });

  test('throws when principal is negative', () => {
    expect(() => validateInput({ ...valid, principal: -100 })).toThrow(
      'Deposit must be a positive number'
    );
  });

  test('throws when principal is not a number', () => {
    expect(() => validateInput({ ...valid, principal: NaN })).toThrow(
      'Deposit must be a positive number'
    );
  });
});

describe('Given invalid interest rate', () => {
  const valid = {
    principal: 10000,
    rate: 1.1,
    termInMonths: 36,
    frequency: Frequency.Annual,
  };

  test('throws when rate is zero', () => {
    expect(() => validateInput({ ...valid, rate: 0 })).toThrow(
      'Interest rate must be a positive number'
    );
  });

  test('throws when rate is negative', () => {
    expect(() => validateInput({ ...valid, rate: -1 })).toThrow(
      'Interest rate must be a positive number'
    );
  });

  test('throws when rate is not a number', () => {
    expect(() => validateInput({ ...valid, rate: NaN })).toThrow(
      'Interest rate must be a positive number'
    );
  });
});

describe('Given invalid investment term', () => {
  const valid = {
    principal: 10000,
    rate: 1.1,
    termInMonths: 36,
    frequency: Frequency.Annual,
  };

  test('throws when term is zero', () => {
    expect(() => validateInput({ ...valid, termInMonths: 0 })).toThrow(
      'Investment term must be a positive whole number of months'
    );
  });

  test('throws when term is negative', () => {
    expect(() => validateInput({ ...valid, termInMonths: -6 })).toThrow(
      'Investment term must be a positive whole number of months'
    );
  });

  test('throws when term is fractional', () => {
    expect(() => validateInput({ ...valid, termInMonths: 1.5 })).toThrow(
      'Investment term must be a positive whole number of months'
    );
  });

  test('throws when term is not a number', () => {
    expect(() => validateInput({ ...valid, termInMonths: NaN })).toThrow(
      'Investment term must be a positive whole number of months'
    );
  });
});

describe('Given invalid frequency', () => {
  const valid = {
    principal: 10000,
    rate: 1.1,
    termInMonths: 36,
    frequency: Frequency.Annual,
  };

  test('throws when frequency is invalid', () => {
    expect(() => validateInput({ ...valid, frequency: 'weekly' as never })).toThrow(
      'Interest paid must be one of'
    );
  });
});
