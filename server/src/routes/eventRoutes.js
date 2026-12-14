const express = require('express');
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { validateBody, validateObjectId } = require('../middleware/validateMiddleware');
const {
  validateEventInput,
  validateEventUpdateInput,
} = require('../validators/eventValidator');

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', validateObjectId('id'), getEventById);
router.post(
  '/',
  authenticate,
  authorizeRoles('organization'),
  validateBody(validateEventInput),
  createEvent
);
router.put(
  '/:id',
  authenticate,
  authorizeRoles('organization'),
  validateObjectId('id'),
  validateBody(validateEventUpdateInput),
  updateEvent
);
router.delete(
  '/:id',
  authenticate,
  authorizeRoles('organization', 'admin'),
  validateObjectId('id'),
  deleteEvent
);

module.exports = router;
