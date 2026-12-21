import api from './api';

/**
 * Normalizes a backend Event document for consistent UI rendering.
 */
export const normalizeEvent = (eventDoc) => {
  if (!eventDoc) return null;
  const orgObj =
    eventDoc.organization && typeof eventDoc.organization === 'object'
      ? eventDoc.organization
      : null;

  return {
    ...eventDoc,
    id: eventDoc._id || eventDoc.id,
    organizationId: orgObj?._id || eventDoc.organization || '',
    organizationName: orgObj?.organizationName || eventDoc.organizationName || 'Community Organization',
    organizationVerificationStatus: orgObj?.verificationStatus || 'pending',
    organizationDetails: orgObj,
    registrationCount: Number(eventDoc.registrationCount ?? 0),
    capacity: Number(eventDoc.capacity ?? 0),
  };
};

export const fetchEvents = async (params = {}, signal) => {
  const response = await api.get('/events', {
    params,
    signal,
    headers: { 'Cache-Control': 'no-cache' },
  });
  const rawEvents = response.data?.data?.events || [];
  const pagination = response.data?.data?.pagination || {
    page: 1,
    limit: 10,
    total: rawEvents.length,
    totalPages: 1,
  };
  return {
    events: rawEvents.map(normalizeEvent),
    pagination,
  };
};

export const fetchEventById = async (eventId, signal) => {
  const response = await api.get(`/events/${eventId}`, {
    signal,
    headers: { 'Cache-Control': 'no-cache' },
  });
  return normalizeEvent(response.data?.data?.event);
};

export const createEventApi = async (payload) => {
  const response = await api.post('/events', payload);
  return normalizeEvent(response.data?.data?.event);
};

export const updateEventApi = async (eventId, payload) => {
  const response = await api.put(`/events/${eventId}`, payload);
  return normalizeEvent(response.data?.data?.event);
};

export const deleteEventApi = async (eventId) => {
  const response = await api.delete(`/events/${eventId}`);
  return response.data;
};
