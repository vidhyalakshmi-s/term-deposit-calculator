"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateInput = validateInput;
const types_1 = require("./types");
function validateInput(input) {
    const { principal, rate, termInMonths, frequency } = input;
    if (!Number.isFinite(principal) || principal <= 0) {
        throw new Error(`Deposit must be a positive number. Received: ${principal}`);
    }
    if (!Number.isFinite(rate) || rate <= 0) {
        throw new Error(`Interest rate must be a positive number. Received: ${rate}`);
    }
    if (!Number.isFinite(termInMonths) || termInMonths <= 0 || !Number.isInteger(termInMonths)) {
        throw new Error(`Investment term must be a positive whole number of months. Received: ${termInMonths}`);
    }
    const validFrequencies = Object.values(types_1.Frequency);
    if (!validFrequencies.includes(frequency)) {
        throw new Error(`Interest paid must be one of: ${validFrequencies.join(', ')}. Received: ${frequency}`);
    }
}
