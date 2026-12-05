const { sendStarterResponse } = require('../utils/starterResponse');

const getAdminDashboard = (req, res) =>
  sendStarterResponse(res, 'GET /api/admin/dashboard', 'Phase 6');
const getAllUsers = (req, res) => sendStarterResponse(res, 'GET /api/admin/users', 'Phase 6');
const getAllOrganizations = (req, res) =>
  sendStarterResponse(res, 'GET /api/admin/organizations', 'Phase 6');
const getAllEvents = (req, res) => sendStarterResponse(res, 'GET /api/admin/events', 'Phase 6');
const verifyOrganization = (req, res) =>
  sendStarterResponse(res, 'PATCH /api/admin/organizations/:id/verify', 'Phase 3 / Phase 6');
const updateUserStatus = (req, res) =>
  sendStarterResponse(res, 'PATCH /api/admin/users/:id/status', 'Phase 6');

module.exports = {
  getAdminDashboard,
  getAllUsers,
  getAllOrganizations,
  getAllEvents,
  verifyOrganization,
  updateUserStatus,
};
