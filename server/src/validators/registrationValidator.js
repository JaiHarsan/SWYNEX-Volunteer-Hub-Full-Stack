const mongoose = require('mongoose');

const validateCreateRegistrationInput = (body) => {
  const errors = [];

  if (!body.eventId || !mongoose.Types.ObjectId.isValid(body.eventId)) {
    errors.push({ field: 'eventId', message: 'A valid eventId is required.' });
  }

  if (body.notes !== undefined && (typeof body.notes !== 'string' || body.notes.length > 500)) {
    errors.push({ field: 'notes', message: 'Notes must be a string of at most 500 characters.' });
  }

  return errors;
};

const validateUpdateRegistrationStatusInput = (body) => {
  const errors = [];

  if (!body.status || !['approved', 'rejected'].includes(body.status)) {
    errors.push({ field: 'status', message: 'Status must be approved or rejected.' });
  }

  return errors;
};

module.exports = {
  validateCreateRegistrationInput,
  validateUpdateRegistrationStatusInput,
};
