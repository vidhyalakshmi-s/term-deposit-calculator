import { Frequency } from './types';

export const COMPOUNDS_PER_YEAR = {
  [Frequency.Monthly]: 12,
  [Frequency.Quarterly]: 4,
  [Frequency.Annual]: 1,
} as const;

export const FREQUENCY_LABEL = {
  [Frequency.Monthly]: 'Monthly',
  [Frequency.Quarterly]: 'Quarterly',
  [Frequency.Annual]: 'Annual',
  [Frequency.Term]: 'At Term',
} as const;
