const { sendStarterResponse } = require('../utils/starterResponse');

const createOrganization = (req, res) => sendStarterResponse(res, 'POST /api/organizations', 'Phase 3');
const getOrganizationProfile = (req, res) =>
  sendStarterResponse(res, 'GET /api/organizations/profile', 'Phase 3');
const updateOrganizationProfile = (req, res) =>
  sendStarterResponse(res, 'PUT /api/organizations/profile', 'Phase 3');
const getOrganizationDashboard = (req, res) =>
  sendStarterResponse(res, 'GET /api/organizations/dashboard', 'Phase 4');

module.exports = {
  createOrganization,
  getOrganizationProfile,
  updateOrganizationProfile,
  getOrganizationDashboard,
};
