/**
 * Standard 501 Not Implemented response for Task 1 starter endpoints.
 * Ensures unimplemented routes never return fake success payloads.
 */
const sendStarterResponse = (res, endpointName, plannedPhase) => {
  return res.status(501).json({
    success: false,
    status: 'not_implemented',
    endpoint: endpointName,
    message: `${endpointName} is a Task 1 starter endpoint. Full database integration is scheduled for ${plannedPhase}.`,
  });
};

module.exports = { sendStarterResponse };
