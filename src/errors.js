class CalculatorError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class InvalidNumberError extends CalculatorError {}

class DivisionByZeroError extends CalculatorError {}

module.exports = {
  CalculatorError,
  InvalidNumberError,
  DivisionByZeroError
};
