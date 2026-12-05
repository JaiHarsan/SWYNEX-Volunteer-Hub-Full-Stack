const express = require('express');
const {
  getAdminDashboard,
  getAllUsers,
  getAllOrganizations,
  getAllEvents,
  verifyOrganization,
  updateUserStatus,
} = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getAllUsers);
router.get('/organizations', getAllOrganizations);
router.get('/events', getAllEvents);
router.patch('/organizations/:id/verify', verifyOrganization);
router.patch('/users/:id/status', updateUserStatus);

module.exports = router;
