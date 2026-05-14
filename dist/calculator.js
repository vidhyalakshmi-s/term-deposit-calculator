"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTermDeposit = calculateTermDeposit;
const types_1 = require("../src/types");
const constants_1 = require("./constants");
const validator_1 = require("./validator");
function calculateTermDeposit(input) {
    (0, validator_1.validateInput)(input);
    const { principal, rate, termInMonths, frequency } = input;
    const r = rate / 100;
    const t = termInMonths / 12;
    let finalBalance;
    if (frequency === types_1.Frequency.Term) {
        // Simple interest : Amt = P(1 + r*t)
        finalBalance = principal * (1 + r * t);
    }
    else {
        // Compound interest: Amt = P(1 + r/n)^(n*t)
        const n = constants_1.COMPOUNDS_PER_YEAR[frequency];
        finalBalance = principal * Math.pow(1 + r / n, n * t);
    }
    const rounded = Math.round(finalBalance);
    return {
        finalBalance: rounded,
        interestPaid: rounded - principal,
    };
}
