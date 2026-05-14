import * as readline from 'readline';
import { calculateTermDeposit } from './calculator';
import { Frequency } from './types';
import { formatCurrency, formatTerm } from './formatter';
import { FREQUENCY_LABEL } from './constants';
import { parsePositiveNumber, parsePositiveInteger, parseFrequency } from './parser';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => rl.question(question, resolve));
}

function printBanner(): void {
  console.log('');
  console.log('╔══════════════════════════════════════╗');
  console.log('║      Term Deposit Calculator         ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('');
}

function printResult(
  principal: number,
  finalBalance: number,
  interestPaid: number,
  termInMonths: number,
  frequency: Frequency
): void {
  console.log('');
  console.log('────────────────────────────────────────');
  console.log('  Results');
  console.log('────────────────────────────────────────');
  console.log(`  Start deposit:    ${formatCurrency(principal)}`);
  console.log(`  Investment term:  ${formatTerm(termInMonths)}`);
  console.log(`  Interest paid:    ${FREQUENCY_LABEL[frequency]}`);
  console.log(`  Interest earned:  ${formatCurrency(interestPaid)}`);
  console.log(`  Final balance:    ${formatCurrency(finalBalance)}`);
  console.log('────────────────────────────────────────');
  console.log('');
}

async function main(): Promise<void> {
  printBanner();

  try {
    const rawPrincipal = await ask('  Start deposit amount (e.g. 10000): $');
    const principal = parsePositiveNumber(rawPrincipal, 'Deposit amount');

    const rawRate = await ask('  Annual interest rate (e.g. 1.10): %');
    const rate = parsePositiveNumber(rawRate, 'Interest rate');

    const rawTerm = await ask('  Investment term in months (e.g. 36 = 3 years): ');
    const termInMonths = parsePositiveInteger(rawTerm, 'Investment term');

    console.log('  Interest paid options:');
    console.log('    1) Monthly');
    console.log('    2) Quarterly');
    console.log('    3) Annually');
    console.log('    4) Term');
    const rawFrequency = await ask('  Choose interest paid (1-4): ');
    const frequency = parseFrequency(rawFrequency);

    const { finalBalance, interestPaid } = calculateTermDeposit({
      principal,
      rate,
      termInMonths,
      frequency,
    });

    printResult(principal, finalBalance, interestPaid, termInMonths, frequency);
  } catch (error) {
    console.error('');
    console.error(`  Error: ${(error as Error).message}`);
    console.error('');
    process.exit(1);
  } finally {
    rl.close();
  }
}

main();
