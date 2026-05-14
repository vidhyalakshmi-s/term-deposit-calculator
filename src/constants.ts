import { Frequency } from './types';

export const COMPOUNDS_PER_YEAR = {
  [Frequency.Monthly]: 12,
  [Frequency.Quarterly]: 4,
  [Frequency.Annual]: 1,
} as const;
