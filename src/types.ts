export enum Frequency {
  Monthly = 'monthly',
  Quarterly = 'quarterly',
  Annual = 'annual',
  Term = 'term',
}

export interface CalculatorInput {
  principal: number;
  rate: number;
  termInMonths: number;
  frequency: Frequency;
}

export interface CalculatorResult {
  finalBalance: number;
  interestPaid: number;
}
