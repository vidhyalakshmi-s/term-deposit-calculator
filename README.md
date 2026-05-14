# Term Deposit Calculator

A CLI tool to calculate the final balance of a term deposit

## Requirements

- Node.js v18+
- npm v8+

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/vidhyalakshmi-s/term-deposit-calculator.git
cd term-deposit-calculator
```

### 2. Install dependencies

```bash
npm install
```

## Usage

```bash
npm start
```

You will be prompted to enter:
Deposit Amount, Interest rate, term in months and frequency of interest payment.

Final balance at end of term and interest paid will be returned as output.

## Running Tests

```bash
npm test
```

## Linting and Formatting

Check for lint errors:

```bash
npm run lint
```

Auto-fix lint errors:

```bash
npm run lint:fix
```

Check formatting:

```bash
npm run format:check
```

Auto-fix formatting:

```bash
npm run format
```

## Example

### Input
╔══════════════════════════════════════╗
║      Term Deposit Calculator         ║
╚══════════════════════════════════════╝
Start deposit amount (e.g. 10000): $10000
Annual interest rate (e.g. 1.10): %1.10
Investment term in months (e.g. 36 = 3 years): 36
Interest paid options: monthly, quarterly, annually, term
Choose interest paid: term

### Output
────────────────────────────────────────
Results
────────────────────────────────────────
Start deposit:    $10,000
Investment term:  3 years
Interest paid:    At Maturity
Interest earned:  $330
Final balance:    $10,330
────────────────────────────────────────
