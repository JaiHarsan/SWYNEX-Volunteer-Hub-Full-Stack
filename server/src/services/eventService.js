const mongoose = require('mongoose');
const Event = require('../models/Event');
const Organization = require('../models/Organization');
const Registration = require('../models/Registration');
const ApiError = require('../utils/ApiError');
const { ALLOWED_EVENT_STATUSES } = require('../validators/eventValidator');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const createEventForOrganization = async (userId, payload) => {
  const organization = await Organization.findOne({ user: userId });
  if (!organization) {
    throw new ApiError(404, 'Organization profile not found for this account.');
  }

  const requestedStatus = payload.status || 'draft';
  if (requestedStatus === 'published' && organization.verificationStatus !== 'verified') {
    throw new ApiError(
      403,
      'Only verified organizations can publish events. Unverified organizations may save events as drafts.'
    );
  }

  const event = await Event.create({
    organization: organization._id,
    title: payload.title.trim(),
    description: payload.description.trim(),
    category: payload.category.trim(),
    location: payload.location.trim(),
    startDate: new Date(payload.startDate),
    endDate: new Date(payload.endDate),
    capacity: Number(payload.capacity),
    imageUrl: payload.imageUrl ? String(payload.imageUrl).trim() : '',
    status: requestedStatus,
  });

  return event.populate('organization', 'organizationName verificationStatus');
};

const listEvents = async ({ page = 1, limit = 10, category, location, status, search, organization } = {}) => {
  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number.parseInt(limit, 10) || 10));

  const query = {};

  if (organization) {
    if (!mongoose.Types.ObjectId.isValid(organization)) {
      throw new ApiError(400, 'Invalid organization filter format.');
    }
    query.organization = organization;
  }

  if (status && status !== 'all') {
    if (!ALLOWED_EVENT_STATUSES.includes(status)) {
      throw new ApiError(400, `Invalid status filter. Allowed: ${ALLOWED_EVENT_STATUSES.join(', ')}.`);
    }
    query.status = status;
  } else if (!status) {
    query.status = 'published';
  }

  if (category && category !== 'All') {
    query.category = category.trim();
  }

  if (location && location !== 'All') {
    query.location = new RegExp(escapeRegex(location.trim()), 'i');
  }

  if (search && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    query.$or = [{ title: regex }, { description: regex }, { location: regex }];
  }

  const skip = (safePage - 1) * safeLimit;

  const [events, total] = await Promise.all([
    Event.find(query)
      .populate('organization', 'organizationName verificationStatus')
      .select('-__v')
      .sort({ startDate: 1 })
      .skip(skip)
      .limit(safeLimit),
    Event.countDocuments(query),
  ]);

  return {
    events,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit) || 1,
    },
  };
};

const getEventById = async (eventId) => {
  const event = await Event.findById(eventId)
    .populate('organization', 'organizationName description email address verificationStatus')
    .select('-__v');

  if (!event) {
    throw new ApiError(404, 'Event not found');
  }

  return event;
};

const updateEventForOrganization = async (eventId, userId, payload) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, 'Event not found');
  }

  const organization = await Organization.findOne({ user: userId });
  if (!organization || event.organization.toString() !== organization._id.toString()) {
    throw new ApiError(403, 'You do not have permission to modify this event.');
  }

  if (payload.status === 'published' && organization.verificationStatus !== 'verified') {
    throw new ApiError(403, 'Only verified organizations can publish events.');
  }

  if (payload.capacity !== undefined && Number(payload.capacity) < event.registrationCount) {
    throw new ApiError(
      400,
      `Capacity cannot be less than current registrationCount (${event.registrationCount}).`
    );
  }

  const nextStart = payload.startDate !== undefined ? new Date(payload.startDate) : event.startDate;
  const nextEnd = payload.endDate !== undefined ? new Date(payload.endDate) : event.endDate;
  if (nextEnd < nextStart) {
    throw new ApiError(400, 'endDate must be on or after startDate.');
  }

  // Whitelist only allowed updatable fields
  if (payload.title !== undefined) event.title = payload.title.trim();
  if (payload.description !== undefined) event.description = payload.description.trim();
  if (payload.category !== undefined) event.category = payload.category.trim();
  if (payload.location !== undefined) event.location = payload.location.trim();
  if (payload.startDate !== undefined) event.startDate = nextStart;
  if (payload.endDate !== undefined) event.endDate = nextEnd;
  if (payload.capacity !== undefined) event.capacity = Number(payload.capacity);
  if (payload.imageUrl !== undefined) event.imageUrl = String(payload.imageUrl).trim();
  if (payload.status !== undefined) event.status = payload.status;

  await event.save();
  return event.populate('organization', 'organizationName verificationStatus');
};

const deleteEventByOwnerOrAdmin = async (eventId, user) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, 'Event not found');
  }

  if (user.role !== 'admin') {
    const organization = await Organization.findOne({ user: user.sub });
    if (!organization || event.organization.toString() !== organization._id.toString()) {
      throw new ApiError(403, 'You do not have permission to delete this event.');
    }
  }

  // Remove dependent registrations before deleting the event to maintain data integrity
  await Registration.deleteMany({ event: event._id });
  await event.deleteOne();
};

module.exports = {
  createEventForOrganization,
  listEvents,
  getEventById,
  updateEventForOrganization,
  deleteEventByOwnerOrAdmin,
};
