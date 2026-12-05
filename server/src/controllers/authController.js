const { sendStarterResponse } = require('../utils/starterResponse');

const register = (req, res) => sendStarterResponse(res, 'POST /api/auth/register', 'Phase 2');
const login = (req, res) => sendStarterResponse(res, 'POST /api/auth/login', 'Phase 2');
const logout = (req, res) => sendStarterResponse(res, 'POST /api/auth/logout', 'Phase 2');
const getMe = (req, res) => sendStarterResponse(res, 'GET /api/auth/me', 'Phase 2');

module.exports = { register, login, logout, getMe };
