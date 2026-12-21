const Event = require('../models/Event');
const Organization = require('../models/Organization');
const Registration = require('../models/Registration');
const ApiError = require('../utils/ApiError');

const EVENT_POPULATE = {
  path: 'event',
  select:
    'title description category location startDate endDate capacity registrationCount imageUrl status organization',
  populate: {
    path: 'organization',
    select: 'organizationName verificationStatus',
  },
};

const createRegistrationForVolunteer = async (volunteerId, { eventId, notes = '' }) => {
  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, 'Event not found');
  }

  if (event.status !== 'published') {
    throw new ApiError(400, 'Registrations are only open for published events.');
  }

  if (new Date(event.endDate) < new Date()) {
    throw new ApiError(400, 'Cannot register for an event that has already ended.');
  }

  const existing = await Registration.findOne({ event: eventId, volunteer: volunteerId });
  if (existing && existing.status !== 'cancelled') {
    throw new ApiError(409, 'You are already registered for this event.');
  }

  // Atomically reserve a capacity slot only if registrationCount < capacity
  const updatedEvent = await Event.findOneAndUpdate(
    {
      _id: eventId,
      status: 'published',
      $expr: { $lt: ['$registrationCount', '$capacity'] },
    },
    { $inc: { registrationCount: 1 } },
    { new: true }
  );

  if (!updatedEvent) {
    throw new ApiError(409, 'This event has reached full volunteer capacity.');
  }

  let registration;
  try {
    if (existing && existing.status === 'cancelled') {
      existing.status = 'pending';
      existing.attendanceStatus = 'not-marked';
      existing.notes = notes ? notes.trim() : '';
      registration = await existing.save();
    } else {
      registration = await Registration.create({
        event: eventId,
        volunteer: volunteerId,
        status: 'pending',
        notes: notes ? notes.trim() : '',
      });
    }
  } catch (err) {
    // Roll back reserved capacity slot if registration save fails
    await Event.findOneAndUpdate(
      { _id: eventId, registrationCount: { $gt: 0 } },
      { $inc: { registrationCount: -1 } }
    );
    if (err.code === 11000) {
      throw new ApiError(409, 'You are already registered for this event.');
    }
    throw err;
  }

  await registration.populate(EVENT_POPULATE);
  return { registration, event: updatedEvent };
};

const listVolunteerRegistrations = async (volunteerId) => {
  return Registration.find({ volunteer: volunteerId })
    .populate(EVENT_POPULATE)
    .select('-__v')
    .sort({ registeredAt: -1 });
};

const listOrganizationRegistrations = async (userId) => {
  const organization = await Organization.findOne({ user: userId });
  if (!organization) {
    throw new ApiError(404, 'Organization profile not found.');
  }

  const orgEvents = await Event.find({ organization: organization._id }).select('_id');
  const eventIds = orgEvents.map((e) => e._id);

  return Registration.find({ event: { $in: eventIds } })
    .populate('volunteer', 'name email')
    .populate('event', 'title startDate endDate location capacity registrationCount status')
    .select('-__v')
    .sort({ registeredAt: -1 });
};

const getRegistrationById = async (registrationId, user) => {
  const registration = await Registration.findById(registrationId)
    .populate('volunteer', 'name email')
    .populate(EVENT_POPULATE)
    .select('-__v');

  if (!registration) {
    throw new ApiError(404, 'Registration not found');
  }

  if (user.role === 'admin') {
    return registration;
  }

  if (user.role === 'volunteer') {
    if (registration.volunteer?._id?.toString() !== user.sub) {
      throw new ApiError(403, 'You do not have permission to view this registration.');
    }
    return registration;
  }

  if (user.role === 'organization') {
    const organization = await Organization.findOne({ user: user.sub });
    const eventOrgId =
      registration.event?.organization?._id?.toString() ||
      registration.event?.organization?.toString();
    if (!organization || eventOrgId !== organization._id.toString()) {
      throw new ApiError(403, 'You do not have permission to view this registration.');
    }
    return registration;
  }

  throw new ApiError(403, 'You do not have permission to view this registration.');
};

const cancelVolunteerRegistration = async (registrationId, volunteerId) => {
  const registration = await Registration.findById(registrationId);
  if (!registration) {
    throw new ApiError(404, 'Registration not found');
  }

  if (registration.volunteer.toString() !== volunteerId) {
    throw new ApiError(403, 'You do not have permission to cancel this registration.');
  }

  if (registration.status === 'cancelled') {
    throw new ApiError(400, 'Registration is already cancelled.');
  }

  const previousStatus = registration.status;
  registration.status = 'cancelled';
  await registration.save();

  let updatedEvent = null;
  if (previousStatus === 'pending' || previousStatus === 'approved') {
    updatedEvent = await Event.findOneAndUpdate(
      { _id: registration.event, registrationCount: { $gt: 0 } },
      { $inc: { registrationCount: -1 } },
      { new: true }
    );
  } else {
    updatedEvent = await Event.findById(registration.event);
  }

  await registration.populate(EVENT_POPULATE);
  return { registration, event: updatedEvent };
};

const updateRegistrationStatusByOrg = async (registrationId, userId, nextStatus) => {
  const registration = await Registration.findById(registrationId).populate('event');
  if (!registration) {
    throw new ApiError(404, 'Registration not found');
  }

  const organization = await Organization.findOne({ user: userId });
  if (
    !organization ||
    !registration.event ||
    registration.event.organization.toString() !== organization._id.toString()
  ) {
    throw new ApiError(403, 'You do not have permission to update this registration.');
  }

  if (registration.status === 'cancelled') {
    throw new ApiError(400, 'Cannot update status of a cancelled registration.');
  }

  const prevStatus = registration.status;
  if (prevStatus === nextStatus) {
    await registration.populate('volunteer', 'name email');
    return registration;
  }

  if (nextStatus === 'rejected' && (prevStatus === 'pending' || prevStatus === 'approved')) {
    await Event.findOneAndUpdate(
      { _id: registration.event._id, registrationCount: { $gt: 0 } },
      { $inc: { registrationCount: -1 } }
    );
  } else if (nextStatus === 'approved' && prevStatus === 'rejected') {
    const reserved = await Event.findOneAndUpdate(
      {
        _id: registration.event._id,
        $expr: { $lt: ['$registrationCount', '$capacity'] },
      },
      { $inc: { registrationCount: 1 } },
      { new: true }
    );
    if (!reserved) {
      throw new ApiError(409, 'Event capacity is full; cannot approve this registration.');
    }
  }

  registration.status = nextStatus;
  await registration.save();
  await registration.populate('volunteer', 'name email');
  await registration.populate(EVENT_POPULATE);
  return registration;
};

module.exports = {
  createRegistrationForVolunteer,
  listVolunteerRegistrations,
  listOrganizationRegistrations,
  getRegistrationById,
  cancelVolunteerRegistration,
  updateRegistrationStatusByOrg,
};
