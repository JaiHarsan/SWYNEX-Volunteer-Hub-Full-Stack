const validateRegisterInput = (body) => {
  const errors = [];

  if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters.' });
  }

  if (!body.email || !/^\S+@\S+\.\S+$/.test(body.email)) {
    errors.push({ field: 'email', message: 'A valid email address is required.' });
  }

  if (!body.password || typeof body.password !== 'string' || body.password.length < 8) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters.' });
  }

  if (body.role && !['volunteer', 'organization'].includes(body.role)) {
    errors.push({ field: 'role', message: 'Role must be volunteer or organization.' });
  }

  return errors;
};

const validateLoginInput = (body) => {
  const errors = [];

  if (!body.email || !/^\S+@\S+\.\S+$/.test(body.email)) {
    errors.push({ field: 'email', message: 'A valid email address is required.' });
  }

  if (!body.password || typeof body.password !== 'string') {
    errors.push({ field: 'password', message: 'Password is required.' });
  }

  return errors;
};

module.exports = { validateRegisterInput, validateLoginInput };
