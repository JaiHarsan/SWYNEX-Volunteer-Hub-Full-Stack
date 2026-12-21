const asyncHandler = require('../utils/asyncHandler');
const {
  createRegistrationForVolunteer,
  listVolunteerRegistrations,
  listOrganizationRegistrations,
  getRegistrationById: findRegistrationById,
  cancelVolunteerRegistration,
  updateRegistrationStatusByOrg,
} = require('../services/registrationService');

const createRegistration = asyncHandler(async (req, res) => {
  const { registration, event } = await createRegistrationForVolunteer(req.user.sub, req.body);

  res.status(201).json({
    success: true,
    message: 'Registered for event successfully',
    data: { registration, event },
  });
});

const getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await listVolunteerRegistrations(req.user.sub);

  res.status(200).json({
    success: true,
    data: { registrations },
  });
});

const getOrganizationRegistrations = asyncHandler(async (req, res) => {
  const registrations = await listOrganizationRegistrations(req.user.sub);

  res.status(200).json({
    success: true,
    data: { registrations },
  });
});

const getRegistrationById = asyncHandler(async (req, res) => {
  const registration = await findRegistrationById(req.params.id, req.user);

  res.status(200).json({
    success: true,
    data: { registration },
  });
});

const cancelRegistration = asyncHandler(async (req, res) => {
  const { registration, event } = await cancelVolunteerRegistration(req.params.id, req.user.sub);

  res.status(200).json({
    success: true,
    message: 'Registration cancelled successfully',
    data: { registration, event },
  });
});

const updateRegistrationStatus = asyncHandler(async (req, res) => {
  const registration = await updateRegistrationStatusByOrg(
    req.params.id,
    req.user.sub,
    req.body.status
  );

  res.status(200).json({
    success: true,
    message: `Registration ${req.body.status} successfully`,
    data: { registration },
  });
});

module.exports = {
  createRegistration,
  getMyRegistrations,
  getOrganizationRegistrations,
  getRegistrationById,
  cancelRegistration,
  updateRegistrationStatus,
};
