const express = require('express');
const {
  createRegistration,
  getMyRegistrations,
  getOrganizationRegistrations,
  getRegistrationById,
  cancelRegistration,
  updateRegistrationStatus,
} = require('../controllers/registrationController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { validateBody, validateObjectId } = require('../middleware/validateMiddleware');
const {
  validateCreateRegistrationInput,
  validateUpdateRegistrationStatusInput,
} = require('../validators/registrationValidator');

const router = express.Router();

router.use(authenticate);

router.post(
  '/',
  authorizeRoles('volunteer'),
  validateBody(validateCreateRegistrationInput),
  createRegistration
);
router.get('/my', authorizeRoles('volunteer'), getMyRegistrations);
router.get('/organization', authorizeRoles('organization'), getOrganizationRegistrations);
router.get(
  '/:id',
  authorizeRoles('volunteer', 'organization', 'admin'),
  validateObjectId('id'),
  getRegistrationById
);
router.delete(
  '/:id',
  authorizeRoles('volunteer'),
  validateObjectId('id'),
  cancelRegistration
);
router.patch(
  '/:id/cancel',
  authorizeRoles('volunteer'),
  validateObjectId('id'),
  cancelRegistration
);
router.patch(
  '/:id/status',
  authorizeRoles('organization'),
  validateObjectId('id'),
  validateBody(validateUpdateRegistrationStatusInput),
  updateRegistrationStatus
);

module.exports = router;
