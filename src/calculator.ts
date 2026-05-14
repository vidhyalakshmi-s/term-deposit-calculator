import { CalculatorInput, CalculatorResult, Frequency } from '../src/types';
import { COMPOUNDS_PER_YEAR } from './constants';
import { validateInput } from './validator';

export function calculateTermDeposit(input: CalculatorInput): CalculatorResult {
  validateInput(input);
  const { principal, rate, termInMonths, frequency } = input;

  const r = rate / 100;
  const t = termInMonths / 12;

  let finalBalance: number;

  if (frequency === Frequency.Term) {
    // Simple interest : Amt = P(1 + r*t)
    finalBalance = principal * (1 + r * t);
  } else {
    // Compound interest: Amt = P(1 + r/n)^(n*t)
    const n = COMPOUNDS_PER_YEAR[frequency];
    finalBalance = principal * Math.pow(1 + r / n, n * t);
  }

  const rounded = Math.round(finalBalance);

  return {
    finalBalance: rounded,
    interestPaid: rounded - principal,
  };
}
