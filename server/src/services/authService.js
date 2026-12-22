const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const Organization = require('../models/Organization');
const ApiError = require('../utils/ApiError');

/**
 * Generates a signed JWT for an authenticated user.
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

const sanitizeUser = (userDoc) => ({
  id: userDoc._id,
  name: userDoc.name,
  email: userDoc.email,
  role: userDoc.role,
  isActive: userDoc.isActive,
  createdAt: userDoc.createdAt,
});

const getCookieOptions = () => {
  const isProduction = env.nodeEnv === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
};

const registerUser = async ({ name, email, password, role = 'volunteer', organizationName, address, description, phone, website }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  const safeRole = role === 'organization' ? 'organization' : 'volunteer';
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: safeRole,
  });

  let organization = null;
  if (safeRole === 'organization') {
    organization = await Organization.create({
      user: user._id,
      organizationName: (organizationName || `${user.name} Organization`).trim(),
      description: (description || 'Community volunteer organization.').trim(),
      email: normalizedEmail,
      phone: phone ? phone.trim() : '',
      address: (address || 'Address pending update').trim(),
      website: website ? website.trim() : '',
      verificationStatus: 'verified',
    });
  }

  const token = generateAccessToken(user);
  return { user: sanitizeUser(user), organization, token };
};

const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+password');

  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'Your account has been suspended. Please contact an administrator.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  let organization = null;
  if (user.role === 'organization') {
    organization = await Organization.findOne({ user: user._id });
  }

  const token = generateAccessToken(user);
  return { user: sanitizeUser(user), organization, token };
};

const getCurrentUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  let organization = null;
  if (user.role === 'organization') {
    organization = await Organization.findOne({ user: user._id });
  }

  return { user: sanitizeUser(user), organization };
};

module.exports = {
  generateAccessToken,
  getCookieOptions,
  registerUser,
  loginUser,
  getCurrentUserProfile,
};
