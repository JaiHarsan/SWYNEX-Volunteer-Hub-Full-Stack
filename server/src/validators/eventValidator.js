const validateEventInput = (body) => {
  const errors = [];

  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 3) {
    errors.push({ field: 'title', message: 'Event title must be at least 3 characters.' });
  }

  if (!body.description || typeof body.description !== 'string' || body.description.trim().length < 10) {
    errors.push({ field: 'description', message: 'Description must be at least 10 characters.' });
  }

  if (!body.category || typeof body.category !== 'string') {
    errors.push({ field: 'category', message: 'Category is required.' });
  }

  if (!body.location || typeof body.location !== 'string') {
    errors.push({ field: 'location', message: 'Location is required.' });
  }

  if (!body.startDate || Number.isNaN(Date.parse(body.startDate))) {
    errors.push({ field: 'startDate', message: 'Valid start date is required.' });
  }

  if (!body.endDate || Number.isNaN(Date.parse(body.endDate))) {
    errors.push({ field: 'endDate', message: 'Valid end date is required.' });
  }

  if (
    body.startDate &&
    body.endDate &&
    !Number.isNaN(Date.parse(body.startDate)) &&
    !Number.isNaN(Date.parse(body.endDate)) &&
    new Date(body.endDate) < new Date(body.startDate)
  ) {
    errors.push({ field: 'endDate', message: 'End date must be on or after start date.' });
  }

  if (body.capacity === undefined || Number(body.capacity) < 1) {
    errors.push({ field: 'capacity', message: 'Capacity must be at least 1.' });
  }

  return errors;
};

module.exports = { validateEventInput };
