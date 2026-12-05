const express = require('express');
const {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
  updateRegistrationStatus,
} = require('../controllers/registrationController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticate);

router.post('/', authorizeRoles('volunteer'), createRegistration);
router.get('/my', authorizeRoles('volunteer'), getMyRegistrations);
router.patch('/:id/cancel', authorizeRoles('volunteer'), cancelRegistration);
router.patch('/:id/status', authorizeRoles('organization'), updateRegistrationStatus);

module.exports = router;
