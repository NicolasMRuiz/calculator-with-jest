const calculator = require("../src/calculator");
const validator = require("../src/validator");
const {
  CalculatorError,
  InvalidNumberError,
  DivisionByZeroError
} = require("../src/errors");

describe("Calculator module", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("add", () => {
    test.each([
      [2, 3, 5],
      [-5, 2, -3],
      [1.5, 2.25, 3.75],
      [0, 0, 0]
    ])("returns %d + %d = %d", (a, b, expected) => {
      expect(calculator.add(a, b)).toBe(expected);
    });
  });

  describe("subtract", () => {
    test.each([
      [10, 4, 6],
      [-5, -5, 0],
      [5.5, 2.2, 3.3],
      [0, 7, -7]
    ])("returns %d - %d = %d", (a, b, expected) => {
      expect(calculator.subtract(a, b)).toBeCloseTo(expected);
    });
  });

  describe("multiply", () => {
    test.each([
      [3, 4, 12],
      [-2, 8, -16],
      [-2, -8, 16],
      [2.5, 4, 10],
      [1e12, 3, 3e12]
    ])("returns %d * %d = %d", (a, b, expected) => {
      expect(calculator.multiply(a, b)).toBe(expected);
    });
  });

  describe("divide", () => {
    test.each([
      [10, 2, 5],
      [-9, 3, -3],
      [7.5, 2.5, 3],
      [1, 3, 0.3333333333333333]
    ])("returns %d / %d = %d", (a, b, expected) => {
      expect(calculator.divide(a, b)).toBeCloseTo(expected);
    });

    test("throws a controlled error when dividing by zero", () => {
      expect(() => calculator.divide(10, 0)).toThrow(DivisionByZeroError);
      expect(() => calculator.divide(10, 0)).toThrow("Division by zero is not allowed.");
    });
  });

  describe("input validation", () => {
    const invalidValues = ["10", null, undefined, NaN, Infinity, -Infinity, {}, []];

    test.each(invalidValues)(
      "throws InvalidNumberError when add receives invalid input: %p",
      (invalidValue) => {
        expect(() => calculator.add(invalidValue, 2)).toThrow(InvalidNumberError);
      }
    );

    test.each(invalidValues)(
      "throws InvalidNumberError when subtract receives invalid input: %p",
      (invalidValue) => {
        expect(() => calculator.subtract(2, invalidValue)).toThrow(InvalidNumberError);
      }
    );

    test.each(invalidValues)(
      "throws InvalidNumberError when multiply receives invalid input: %p",
      (invalidValue) => {
        expect(() => calculator.multiply(invalidValue, 2)).toThrow(InvalidNumberError);
      }
    );

    test.each(invalidValues)(
      "throws InvalidNumberError when divide receives invalid input: %p",
      (invalidValue) => {
        expect(() => calculator.divide(2, invalidValue)).toThrow(InvalidNumberError);
      }
    );
  });

  describe("custom errors", () => {
    test("InvalidNumberError extends CalculatorError", () => {
      const error = new InvalidNumberError("invalid");

      expect(error).toBeInstanceOf(CalculatorError);
      expect(error.name).toBe("InvalidNumberError");
    });

    test("DivisionByZeroError extends CalculatorError", () => {
      const error = new DivisionByZeroError("division");

      expect(error).toBeInstanceOf(CalculatorError);
      expect(error.name).toBe("DivisionByZeroError");
    });
  });

  describe("module collaboration", () => {
    test("delegates operand validation before performing the operation", () => {
      const validatorSpy = jest.spyOn(validator, "assertValidNumber");

      calculator.add(1, 2);

      expect(validatorSpy).toHaveBeenCalledTimes(2);
      expect(validatorSpy).toHaveBeenNthCalledWith(1, 1, "a");
      expect(validatorSpy).toHaveBeenNthCalledWith(2, 2, "b");
    });
  });
});
