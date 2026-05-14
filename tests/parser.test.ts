import { parsePositiveNumber, parsePositiveInteger, parseFrequency } from '../src/parser';
import { Frequency } from '../src/types';

describe('parsePositiveNumber', () => {
  test('parses a plain number string', () => {
    expect(parsePositiveNumber('10000', 'principal')).toBe(10000);
  });

  test('parses a number with dollar sign', () => {
    expect(parsePositiveNumber('$10000', 'principal')).toBe(10000);
  });

  test('parses a number with percent sign', () => {
    expect(parsePositiveNumber('1.10%', 'rate')).toBe(1.1);
  });

  test('parses a number with comma separators', () => {
    expect(parsePositiveNumber('10,000', 'principal')).toBe(10000);
  });

  test('parses a decimal number', () => {
    expect(parsePositiveNumber('1.10', 'rate')).toBe(1.1);
  });

  test('throws on zero', () => {
    expect(() => parsePositiveNumber('0', 'principal')).toThrow(
      'principal must be a positive number'
    );
  });

  test('throws on negative number', () => {
    expect(() => parsePositiveNumber('-100', 'principal')).toThrow(
      'principal must be a positive number'
    );
  });

  test('throws on empty string', () => {
    expect(() => parsePositiveNumber('', 'principal')).toThrow(
      'principal must be a positive number'
    );
  });
});

describe('parsePositiveInteger', () => {
  test('parses a valid integer string', () => {
    expect(parsePositiveInteger('36', 'term')).toBe(36);
  });

  test('throws on zero', () => {
    expect(() => parsePositiveInteger('0', 'term')).toThrow('term must be a positive whole number');
  });

  test('throws on negative number', () => {
    expect(() => parsePositiveInteger('-6', 'term')).toThrow(
      'term must be a positive whole number'
    );
  });

  test('throws on decimal number', () => {
    expect(() => parsePositiveInteger('1.5', 'term')).toThrow(
      'term must be a positive whole number'
    );
  });

  test('throws on empty string', () => {
    expect(() => parsePositiveInteger('', 'term')).toThrow('term must be a positive whole number');
  });
});

describe('parseFrequency', () => {
  test('parses "1" as monthly', () => {
    expect(parseFrequency('1')).toBe(Frequency.Monthly);
  });

  test('parses "2" as quarterly', () => {
    expect(parseFrequency('2')).toBe(Frequency.Quarterly);
  });

  test('parses "3" as annually', () => {
    expect(parseFrequency('3')).toBe(Frequency.Annual);
  });

  test('parses "4" as at term', () => {
    expect(parseFrequency('4')).toBe(Frequency.Term);
  });

  test('parses input with surrounding whitespace', () => {
    expect(parseFrequency('  1  ')).toBe(Frequency.Monthly);
  });

  test('throws on invalid input', () => {
    expect(() => parseFrequency('weekly')).toThrow(
      'Please enter 1 (monthly), 2 (quarterly), 3 (annually), or 4 (at maturity)'
    );
  });

  test('throws on empty string', () => {
    expect(() => parseFrequency('')).toThrow(
      'Please enter 1 (monthly), 2 (quarterly), 3 (annually), or 4 (at maturity)'
    );
  });
});
