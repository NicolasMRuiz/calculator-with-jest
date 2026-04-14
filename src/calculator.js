const validator = require("./validator");
const { DivisionByZeroError } = require("./errors");

function validateOperands(a, b) {
  validator.assertValidNumber(a, "a");
  validator.assertValidNumber(b, "b");
}

function add(a, b) {
  validateOperands(a, b);
  return a + b;
}

function subtract(a, b) {
  validateOperands(a, b);
  return a - b;
}

function multiply(a, b) {
  validateOperands(a, b);
  return a * b;
}

function divide(a, b) {
  validateOperands(a, b);

  if (b === 0) {
    throw new DivisionByZeroError("Division by zero is not allowed.");
  }

  return a / b;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide
};
