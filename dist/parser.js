"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePositiveNumber = parsePositiveNumber;
exports.parsePositiveInteger = parsePositiveInteger;
exports.parseFrequency = parseFrequency;
const types_1 = require("./types");
function parsePositiveNumber(raw, fieldName) {
    const value = parseFloat(raw.replace(/[$,%\s]/g, ''));
    if (isNaN(value) || value <= 0) {
        throw new Error(`${fieldName} must be a positive number. Received: "${raw.trim()}"`);
    }
    return value;
}
function parsePositiveInteger(raw, fieldName) {
    const value = parseInt(raw.trim(), 10);
    if (isNaN(value) || value <= 0 || value.toString() !== raw.trim()) {
        throw new Error(`${fieldName} must be a positive whole number. Received: "${raw.trim()}"`);
    }
    return value;
}
function parseFrequency(raw) {
    const map = {
        '1': types_1.Frequency.Monthly,
        '2': types_1.Frequency.Quarterly,
        '3': types_1.Frequency.Annual,
        '4': types_1.Frequency.Term,
    };
    const key = raw.trim().toLowerCase();
    const frequency = map[key];
    if (!frequency) {
        throw new Error(`Please enter 1 (monthly), 2 (quarterly), 3 (annually), or 4 (at maturity). Received: "${raw.trim()}"`);
    }
    return frequency;
}
