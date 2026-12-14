const ALLOWED_EVENT_STATUSES = ['draft', 'published', 'cancelled', 'completed'];

const validateEventInput = (body) => {
  const errors = [];

  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 3) {
    errors.push({ field: 'title', message: 'Event title must be at least 3 characters.' });
  } else if (body.title.trim().length > 160) {
    errors.push({ field: 'title', message: 'Event title cannot exceed 160 characters.' });
  }

  if (!body.description || typeof body.description !== 'string' || body.description.trim().length < 10) {
    errors.push({ field: 'description', message: 'Description must be at least 10 characters.' });
  } else if (body.description.trim().length > 3000) {
    errors.push({ field: 'description', message: 'Description cannot exceed 3000 characters.' });
  }

  if (!body.category || typeof body.category !== 'string' || !body.category.trim()) {
    errors.push({ field: 'category', message: 'Category is required.' });
  }

  if (!body.location || typeof body.location !== 'string' || !body.location.trim()) {
    errors.push({ field: 'location', message: 'Location is required.' });
  }

  if (!body.startDate || Number.isNaN(Date.parse(body.startDate))) {
    errors.push({ field: 'startDate', message: 'Valid startDate is required.' });
  }

  if (!body.endDate || Number.isNaN(Date.parse(body.endDate))) {
    errors.push({ field: 'endDate', message: 'Valid endDate is required.' });
  }

  if (
    body.startDate &&
    body.endDate &&
    !Number.isNaN(Date.parse(body.startDate)) &&
    !Number.isNaN(Date.parse(body.endDate)) &&
    new Date(body.endDate) < new Date(body.startDate)
  ) {
    errors.push({ field: 'endDate', message: 'endDate must be on or after startDate.' });
  }

  const cap = Number(body.capacity);
  if (body.capacity === undefined || body.capacity === null || !Number.isInteger(cap) || cap < 1) {
    errors.push({ field: 'capacity', message: 'Capacity must be a positive integer of at least 1.' });
  }

  if (body.status !== undefined && !ALLOWED_EVENT_STATUSES.includes(body.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${ALLOWED_EVENT_STATUSES.join(', ')}.`,
    });
  }

  return errors;
};

const validateEventUpdateInput = (body) => {
  const errors = [];
  const updatableKeys = [
    'title',
    'description',
    'category',
    'location',
    'startDate',
    'endDate',
    'capacity',
    'imageUrl',
    'status',
  ];

  const hasAtLeastOneField = updatableKeys.some((key) => body[key] !== undefined);
  if (!hasAtLeastOneField) {
    errors.push({ field: 'body', message: 'At least one updatable event field must be provided.' });
    return errors;
  }

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length < 3 || body.title.trim().length > 160) {
      errors.push({ field: 'title', message: 'Event title must be between 3 and 160 characters.' });
    }
  }

  if (body.description !== undefined) {
    if (
      typeof body.description !== 'string' ||
      body.description.trim().length < 10 ||
      body.description.trim().length > 3000
    ) {
      errors.push({
        field: 'description',
        message: 'Description must be between 10 and 3000 characters.',
      });
    }
  }

  if (body.category !== undefined && (typeof body.category !== 'string' || !body.category.trim())) {
    errors.push({ field: 'category', message: 'Category cannot be empty.' });
  }

  if (body.location !== undefined && (typeof body.location !== 'string' || !body.location.trim())) {
    errors.push({ field: 'location', message: 'Location cannot be empty.' });
  }

  if (body.startDate !== undefined && Number.isNaN(Date.parse(body.startDate))) {
    errors.push({ field: 'startDate', message: 'startDate must be a valid date.' });
  }

  if (body.endDate !== undefined && Number.isNaN(Date.parse(body.endDate))) {
    errors.push({ field: 'endDate', message: 'endDate must be a valid date.' });
  }

  if (
    body.startDate !== undefined &&
    body.endDate !== undefined &&
    !Number.isNaN(Date.parse(body.startDate)) &&
    !Number.isNaN(Date.parse(body.endDate)) &&
    new Date(body.endDate) < new Date(body.startDate)
  ) {
    errors.push({ field: 'endDate', message: 'endDate must be on or after startDate.' });
  }

  if (body.capacity !== undefined) {
    const cap = Number(body.capacity);
    if (!Number.isInteger(cap) || cap < 1) {
      errors.push({ field: 'capacity', message: 'Capacity must be a positive integer of at least 1.' });
    }
  }

  if (body.status !== undefined && !ALLOWED_EVENT_STATUSES.includes(body.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${ALLOWED_EVENT_STATUSES.join(', ')}.`,
    });
  }

  return errors;
};

module.exports = {
  ALLOWED_EVENT_STATUSES,
  validateEventInput,
  validateEventUpdateInput,
};
