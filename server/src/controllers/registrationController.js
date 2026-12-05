const { sendStarterResponse } = require('../utils/starterResponse');

const createRegistration = (req, res) =>
  sendStarterResponse(res, 'POST /api/registrations', 'Phase 5');
const getMyRegistrations = (req, res) =>
  sendStarterResponse(res, 'GET /api/registrations/my', 'Phase 5');
const cancelRegistration = (req, res) =>
  sendStarterResponse(res, 'PATCH /api/registrations/:id/cancel', 'Phase 5');
const updateRegistrationStatus = (req, res) =>
  sendStarterResponse(res, 'PATCH /api/registrations/:id/status', 'Phase 5');

module.exports = {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
  updateRegistrationStatus,
};
