const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');

/**
 * Verifies the JWT from HttpOnly cookies or the Authorization Bearer header.
 * Attaches the decoded user payload to req.user.
 */
const authenticate = (req, res, next) => {
  if (!env.jwtSecret) {
    return next(
      new ApiError(500, 'Authentication is not configured on this server (missing JWT_SECRET).')
    );
  }

  const cookieToken = req.cookies ? req.cookies[env.cookieName] : null;
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  const token = cookieToken || bearerToken;

  if (!token) {
    return next(new ApiError(401, 'Authentication required. Please log in.'));
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = decoded;
    return next();
  } catch (error) {
    return next(new ApiError(401, 'Invalid or expired authentication token.'));
  }
};

module.exports = { authenticate };
