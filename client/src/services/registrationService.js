import api from './api';
import { normalizeEvent } from './eventService';

export const normalizeRegistration = (regDoc) => {
  if (!regDoc) return null;
  const normalizedEvent =
    regDoc.event && typeof regDoc.event === 'object' ? normalizeEvent(regDoc.event) : null;
  const volunteerObj =
    regDoc.volunteer && typeof regDoc.volunteer === 'object' ? regDoc.volunteer : null;

  return {
    ...regDoc,
    id: regDoc._id || regDoc.id,
    eventId: normalizedEvent?.id || regDoc.event,
    eventDetails: normalizedEvent,
    volunteerId: volunteerObj?._id || regDoc.volunteer,
    volunteerName: volunteerObj?.name || regDoc.volunteerName || 'Volunteer',
    volunteerEmail: volunteerObj?.email || regDoc.volunteerEmail || '',
  };
};

export const createRegistrationApi = async ({ eventId, notes = '' }) => {
  const response = await api.post('/registrations', { eventId, notes });
  return {
    registration: normalizeRegistration(response.data?.data?.registration),
    event: normalizeEvent(response.data?.data?.event),
  };
};

export const fetchMyRegistrations = async (signal) => {
  const response = await api.get('/registrations/my', {
    signal,
    headers: { 'Cache-Control': 'no-cache' },
  });
  const list = response.data?.data?.registrations || [];
  return list.map(normalizeRegistration);
};

export const fetchOrganizationRegistrations = async (signal) => {
  const response = await api.get('/registrations/organization', {
    signal,
    headers: { 'Cache-Control': 'no-cache' },
  });
  const list = response.data?.data?.registrations || [];
  return list.map(normalizeRegistration);
};

export const fetchRegistrationById = async (id, signal) => {
  const response = await api.get(`/registrations/${id}`, {
    signal,
    headers: { 'Cache-Control': 'no-cache' },
  });
  return normalizeRegistration(response.data?.data?.registration);
};

export const cancelRegistrationApi = async (id) => {
  const response = await api.delete(`/registrations/${id}`);
  return {
    registration: normalizeRegistration(response.data?.data?.registration),
    event: normalizeEvent(response.data?.data?.event),
  };
};

export const updateRegistrationStatusApi = async (id, status) => {
  const response = await api.patch(`/registrations/${id}/status`, { status });
  return normalizeRegistration(response.data?.data?.registration);
};
