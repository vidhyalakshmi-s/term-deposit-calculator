import { Frequency } from './types';

export function parsePositiveNumber(raw: string, fieldName: string): number {
  const value = parseFloat(raw.replace(/[$,%\s]/g, ''));
  if (isNaN(value) || value <= 0) {
    throw new Error(`${fieldName} must be a positive number. Received: "${raw.trim()}"`);
  }
  return value;
}

export function parsePositiveInteger(raw: string, fieldName: string): number {
  const value = parseInt(raw.trim(), 10);
  if (isNaN(value) || value <= 0 || value.toString() !== raw.trim()) {
    throw new Error(`${fieldName} must be a positive whole number. Received: "${raw.trim()}"`);
  }
  return value;
}

export function parseFrequency(raw: string): Frequency {
  const map: Record<string, Frequency> = {
    '1': Frequency.Monthly,
    '2': Frequency.Quarterly,
    '3': Frequency.Annual,
    '4': Frequency.Term,
  };

  const key = raw.trim().toLowerCase();
  const frequency = map[key];

  if (!frequency) {
    throw new Error(
      `Please enter 1 (monthly), 2 (quarterly), 3 (annually), or 4 (at maturity). Received: "${raw.trim()}"`
    );
  }

  return frequency;
}
