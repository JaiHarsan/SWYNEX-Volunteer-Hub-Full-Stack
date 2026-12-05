const { sendStarterResponse } = require('../utils/starterResponse');

const getEvents = (req, res) => sendStarterResponse(res, 'GET /api/events', 'Phase 4');
const getEventById = (req, res) => sendStarterResponse(res, 'GET /api/events/:id', 'Phase 4');
const createEvent = (req, res) => sendStarterResponse(res, 'POST /api/events', 'Phase 4');
const updateEvent = (req, res) => sendStarterResponse(res, 'PUT /api/events/:id', 'Phase 4');
const deleteEvent = (req, res) => sendStarterResponse(res, 'DELETE /api/events/:id', 'Phase 4');

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
