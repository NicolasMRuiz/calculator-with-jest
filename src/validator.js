const { InvalidNumberError } = require("./errors");

function assertValidNumber(value, parameterName) {
  if (typeof value !== "number" || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new InvalidNumberError(
      `Invalid value for "${parameterName}". A finite number is required.`
    );
  }
}

module.exports = {
  assertValidNumber
};
