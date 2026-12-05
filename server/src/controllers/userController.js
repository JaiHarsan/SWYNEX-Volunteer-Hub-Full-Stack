const { sendStarterResponse } = require('../utils/starterResponse');

const getProfile = (req, res) => sendStarterResponse(res, 'GET /api/users/profile', 'Phase 2');
const updateProfile = (req, res) => sendStarterResponse(res, 'PUT /api/users/profile', 'Phase 2');
const getUserRegistrations = (req, res) =>
  sendStarterResponse(res, 'GET /api/users/registrations', 'Phase 5');

module.exports = { getProfile, updateProfile, getUserRegistrations };
