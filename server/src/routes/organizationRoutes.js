const express = require('express');
const {
  createOrganization,
  getOrganizationProfile,
  updateOrganizationProfile,
  getOrganizationDashboard,
} = require('../controllers/organizationController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('organization'));

router.post('/', createOrganization);
router.get('/profile', getOrganizationProfile);
router.put('/profile', updateOrganizationProfile);
router.get('/dashboard', getOrganizationDashboard);

module.exports = router;
