"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const calculator_1 = require("./calculator");
const formatter_1 = require("./formatter");
const constants_1 = require("./constants");
const parser_1 = require("./parser");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function ask(question) {
    return new Promise((resolve) => rl.question(question, resolve));
}
function printBanner() {
    console.log('');
    console.log('╔══════════════════════════════════════╗');
    console.log('║      Term Deposit Calculator         ║');
    console.log('╚══════════════════════════════════════╝');
    console.log('');
}
function printResult(principal, finalBalance, interestPaid, termInMonths, frequency) {
    console.log('');
    console.log('────────────────────────────────────────');
    console.log('  Results');
    console.log('────────────────────────────────────────');
    console.log(`  Start deposit:    ${(0, formatter_1.formatCurrency)(principal)}`);
    console.log(`  Investment term:  ${(0, formatter_1.formatTerm)(termInMonths)}`);
    console.log(`  Interest paid:    ${constants_1.FREQUENCY_LABEL[frequency]}`);
    console.log(`  Interest earned:  ${(0, formatter_1.formatCurrency)(interestPaid)}`);
    console.log(`  Final balance:    ${(0, formatter_1.formatCurrency)(finalBalance)}`);
    console.log('────────────────────────────────────────');
    console.log('');
}
async function main() {
    printBanner();
    try {
        const rawPrincipal = await ask('  Start deposit amount (e.g. 10000): $');
        const principal = (0, parser_1.parsePositiveNumber)(rawPrincipal, 'Deposit amount');
        const rawRate = await ask('  Annual interest rate (e.g. 1.10): %');
        const rate = (0, parser_1.parsePositiveNumber)(rawRate, 'Interest rate');
        const rawTerm = await ask('  Investment term in months (e.g. 36 = 3 years): ');
        const termInMonths = (0, parser_1.parsePositiveInteger)(rawTerm, 'Investment term');
        console.log('  Interest paid options:');
        console.log('    1) Monthly');
        console.log('    2) Quarterly');
        console.log('    3) Annually');
        console.log('    4) Term');
        const rawFrequency = await ask('  Choose interest paid (1-4): ');
        const frequency = (0, parser_1.parseFrequency)(rawFrequency);
        const { finalBalance, interestPaid } = (0, calculator_1.calculateTermDeposit)({
            principal,
            rate,
            termInMonths,
            frequency,
        });
        printResult(principal, finalBalance, interestPaid, termInMonths, frequency);
    }
    catch (error) {
        console.error('');
        console.error(`  Error: ${error.message}`);
        console.error('');
        process.exit(1);
    }
    finally {
        rl.close();
    }
}
main();
