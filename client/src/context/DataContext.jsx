import { createContext, useContext, useState } from 'react';
import {
  INITIAL_EVENTS,
  INITIAL_ORGANIZATIONS,
  INITIAL_REGISTRATIONS,
  INITIAL_REPORTS,
  INITIAL_USERS,
} from '../data/mockData';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [organizations, setOrganizations] = useState(INITIAL_ORGANIZATIONS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);
  const [reports, setReports] = useState(INITIAL_REPORTS);

  const addUserAndOptionalOrg = ({ name, email, role, organizationDetails }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const userId = `usr-${Date.now()}`;
    let organizationId = undefined;

    if (role === 'organization' && organizationDetails) {
      organizationId = `org-${Date.now()}`;
      const newOrg = {
        id: organizationId,
        userId,
        organizationName: organizationDetails.organizationName,
        description: organizationDetails.description || 'Community volunteer organization.',
        email: email.trim().toLowerCase(),
        phone: organizationDetails.phone || '',
        address: organizationDetails.address || '',
        website: organizationDetails.website || '',
        verificationStatus: 'pending',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setOrganizations((prev) => [newOrg, ...prev]);
    }

    const newUser = {
      id: userId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      isActive: true,
      organizationId,
      city: organizationDetails?.city || 'Bengaluru',
      skills: [],
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    setUsers((prev) => [newUser, ...prev]);
    return { success: true, user: newUser };
  };

  const registerForEvent = (eventId, volunteer, notes = '') => {
    const targetEvent = events.find((e) => e.id === eventId);
    if (!targetEvent) {
      return { success: false, message: 'Event not found.' };
    }
    if (targetEvent.status !== 'published') {
      return { success: false, message: 'Registrations are only open for published events.' };
    }
    if (targetEvent.registrationCount >= targetEvent.capacity) {
      return { success: false, message: 'This event has reached full volunteer capacity.' };
    }

    const existing = registrations.find(
      (r) => r.eventId === eventId && r.volunteerId === volunteer.id && r.status !== 'cancelled'
    );
    if (existing) {
      return { success: false, message: 'You are already registered for this event.' };
    }

    const newRegistration = {
      id: `reg-${Date.now()}`,
      eventId,
      volunteerId: volunteer.id,
      volunteerName: volunteer.name,
      volunteerEmail: volunteer.email,
      status: 'pending',
      attendanceStatus: 'not-marked',
      registeredAt: new Date().toISOString(),
      notes,
    };

    setRegistrations((prev) => [newRegistration, ...prev]);
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, registrationCount: e.registrationCount + 1 } : e
      )
    );

    return { success: true, registration: newRegistration };
  };

  const cancelRegistration = (registrationId) => {
    const target = registrations.find((r) => r.id === registrationId);
    if (!target || target.status === 'cancelled') {
      return { success: false, message: 'Registration cannot be cancelled.' };
    }

    setRegistrations((prev) =>
      prev.map((r) => (r.id === registrationId ? { ...r, status: 'cancelled' } : r))
    );
    setEvents((prev) =>
      prev.map((e) =>
        e.id === target.eventId && e.registrationCount > 0
          ? { ...e, registrationCount: e.registrationCount - 1 }
          : e
      )
    );

    return { success: true };
  };

  const updateRegistrationStatus = (registrationId, status) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === registrationId ? { ...r, status } : r))
    );
  };

  const createEvent = (eventInput, organization) => {
    const canPublish = organization?.verificationStatus === 'verified';
    const desiredStatus =
      eventInput.status === 'published' && !canPublish ? 'draft' : eventInput.status || 'draft';

    const newEvent = {
      id: `evt-${Date.now()}`,
      organizationId: organization.id,
      organizationName: organization.organizationName,
      title: eventInput.title,
      description: eventInput.description,
      category: eventInput.category,
      location: eventInput.location,
      venue: eventInput.venue || eventInput.location,
      startDate: eventInput.startDate,
      endDate: eventInput.endDate,
      capacity: Number(eventInput.capacity),
      registrationCount: 0,
      status: desiredStatus,
      requirements: eventInput.requirements || '',
    };

    setEvents((prev) => [newEvent, ...prev]);
    return {
      success: true,
      event: newEvent,
      savedAsDraftNotice: eventInput.status === 'published' && !canPublish,
    };
  };

  const updateEvent = (eventId, updates, organization) => {
    const canPublish = organization?.verificationStatus === 'verified';
    const nextStatus =
      updates.status === 'published' && !canPublish ? 'draft' : updates.status;

    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              ...updates,
              capacity: Number(updates.capacity ?? e.capacity),
              status: nextStatus ?? e.status,
            }
          : e
      )
    );

    return {
      success: true,
      savedAsDraftNotice: updates.status === 'published' && !canPublish,
    };
  };

  const updateOrganizationProfile = (orgId, updates) => {
    setOrganizations((prev) =>
      prev.map((org) => (org.id === orgId ? { ...org, ...updates } : org))
    );
  };

  const verifyOrganization = (orgId, verificationStatus) => {
    setOrganizations((prev) =>
      prev.map((org) => (org.id === orgId ? { ...org, verificationStatus } : org))
    );
  };

  const toggleUserActiveStatus = (userId) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, isActive: !u.isActive } : u))
    );
  };

  const updateReportStatus = (reportId, status) => {
    setReports((prev) =>
      prev.map((rep) => (rep.id === reportId ? { ...rep, status } : rep))
    );
  };

  return (
    <DataContext.Provider
      value={{
        users,
        organizations,
        events,
        registrations,
        reports,
        addUserAndOptionalOrg,
        registerForEvent,
        cancelRegistration,
        updateRegistrationStatus,
        createEvent,
        updateEvent,
        updateOrganizationProfile,
        verifyOrganization,
        toggleUserActiveStatus,
        updateReportStatus,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used within DataProvider');
  }
  return ctx;
};
