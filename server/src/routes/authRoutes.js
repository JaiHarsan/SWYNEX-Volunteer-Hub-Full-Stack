const express = require('express');
const { register, login, logout, getMe } = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBody } = require('../middleware/validateMiddleware');
const { validateRegisterInput, validateLoginInput } = require('../validators/authValidator');

const router = express.Router();

router.post('/register', validateBody(validateRegisterInput), register);
router.post('/login', validateBody(validateLoginInput), login);
router.post('/logout', logout);
router.get('/me', authenticate, getMe);

module.exports = router;
