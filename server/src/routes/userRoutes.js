const express = require('express');
const {
  getProfile,
  updateProfile,
  getUserRegistrations,
} = require('../controllers/userController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/registrations', authorizeRoles('volunteer'), getUserRegistrations);

module.exports = router;
