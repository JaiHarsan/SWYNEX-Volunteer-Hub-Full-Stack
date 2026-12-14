const express = require('express');
const { rateLimit } = require('express-rate-limit');
const env = require('../config/env');
const { register, login, logout, getMe } = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBody } = require('../middleware/validateMiddleware');
const { validateRegisterInput, validateLoginInput } = require('../validators/authValidator');

const router = express.Router();

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  skip: () => env.nodeEnv === 'test',
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
  },
});

router.post('/register', authRateLimiter, validateBody(validateRegisterInput), register);
router.post('/login', authRateLimiter, validateBody(validateLoginInput), login);
router.post('/logout', logout);
router.get('/me', authenticate, getMe);

module.exports = router;
