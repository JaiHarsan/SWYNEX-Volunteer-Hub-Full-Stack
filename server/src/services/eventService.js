const Event = require('../models/Event');

/**
 * Queries published events with optional filters.
 * Starter service method for Phase 4 integration.
 */
const listPublishedEvents = async ({ category, location, search } = {}) => {
  const query = { status: 'published' };

  if (category) {
    query.category = category;
  }
  if (location) {
    query.location = new RegExp(location, 'i');
  }
  if (search) {
    query.$or = [
      { title: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
    ];
  }

  return Event.find(query).populate('organization', 'organizationName verificationStatus').sort({ startDate: 1 });
};

module.exports = { listPublishedEvents };
