const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');
const {
  getCookieOptions,
  registerUser,
  loginUser,
  getCurrentUserProfile,
} = require('../services/authService');

const register = asyncHandler(async (req, res) => {
  const { user, organization, token } = await registerUser(req.body);

  res.cookie(env.cookieName, token, getCookieOptions());
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user,
      ...(organization ? { organization } : {}),
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const { user, organization, token } = await loginUser(req.body);

  res.cookie(env.cookieName, token, getCookieOptions());
  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user,
      ...(organization ? { organization } : {}),
    },
  });
});

const logout = (req, res) => {
  res.clearCookie(env.cookieName, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

const getMe = asyncHandler(async (req, res) => {
  const { user, organization } = await getCurrentUserProfile(req.user.sub);

  res.status(200).json({
    success: true,
    data: {
      user,
      ...(organization ? { organization } : {}),
    },
  });
});

module.exports = { register, login, logout, getMe };
