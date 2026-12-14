const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

/**
 * Runs a validator function against req.body and forwards validation errors.
 */
const validateBody = (validatorFn) => (req, res, next) => {
  const errors = validatorFn(req.body || {});
  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed', errors));
  }
  return next();
};

/**
 * Validates that a route parameter is a valid MongoDB ObjectId.
 */
const validateObjectId = (paramName = 'id') => (req, res, next) => {
  const value = req.params[paramName];
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return next(new ApiError(400, `Invalid ${paramName} format`));
  }
  return next();
};

module.exports = { validateBody, validateObjectId };
