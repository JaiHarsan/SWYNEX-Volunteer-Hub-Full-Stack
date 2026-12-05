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
const { validateBody } = require('../middleware/validateMiddleware');
const { validateEventInput } = require('../validators/eventValidator');

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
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
  validateBody(validateEventInput),
  updateEvent
);
router.delete('/:id', authenticate, authorizeRoles('organization', 'admin'), deleteEvent);

module.exports = router;
