const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * Generates a signed JWT for an authenticated user.
 * Used in Phase 2 when auth endpoints are connected to MongoDB.
 */
const generateAccessToken = (user) => {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured.');
  }
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
};

module.exports = { generateAccessToken };
