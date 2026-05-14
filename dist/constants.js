"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FREQUENCY_LABEL = exports.COMPOUNDS_PER_YEAR = void 0;
const types_1 = require("./types");
exports.COMPOUNDS_PER_YEAR = {
    [types_1.Frequency.Monthly]: 12,
    [types_1.Frequency.Quarterly]: 4,
    [types_1.Frequency.Annual]: 1,
};
exports.FREQUENCY_LABEL = {
    [types_1.Frequency.Monthly]: 'Monthly',
    [types_1.Frequency.Quarterly]: 'Quarterly',
    [types_1.Frequency.Annual]: 'Annual',
    [types_1.Frequency.Term]: 'At Term',
};
