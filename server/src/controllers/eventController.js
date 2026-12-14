const asyncHandler = require('../utils/asyncHandler');
const {
  createEventForOrganization,
  listEvents,
  getEventById: findEventById,
  updateEventForOrganization,
  deleteEventByOwnerOrAdmin,
} = require('../services/eventService');

const getEvents = asyncHandler(async (req, res) => {
  const result = await listEvents(req.query);

  res.status(200).json({
    success: true,
    data: result,
  });
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await findEventById(req.params.id);

  res.status(200).json({
    success: true,
    data: { event },
  });
});

const createEvent = asyncHandler(async (req, res) => {
  const event = await createEventForOrganization(req.user.sub, req.body);

  res.status(201).json({
    success: true,
    message: 'Event created successfully',
    data: { event },
  });
});

const updateEvent = asyncHandler(async (req, res) => {
  const event = await updateEventForOrganization(req.params.id, req.user.sub, req.body);

  res.status(200).json({
    success: true,
    message: 'Event updated successfully',
    data: { event },
  });
});

const deleteEvent = asyncHandler(async (req, res) => {
  await deleteEventByOwnerOrAdmin(req.params.id, req.user);

  res.status(200).json({
    success: true,
    message: 'Event deleted successfully',
  });
});

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
