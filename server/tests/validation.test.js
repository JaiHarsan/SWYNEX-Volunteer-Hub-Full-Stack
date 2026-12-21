const request = require('supertest');
const app = require('../src/app');
const { generateAccessToken } = require('../src/services/authService');

describe('VolunteerHub API — Health, Validation & Auth Middleware', () => {
  const volunteerToken = generateAccessToken({
    _id: '507f1f77bcf86cd799439011',
    email: 'volunteer@test.dev',
    role: 'volunteer',
  });

  const orgToken = generateAccessToken({
    _id: '507f1f77bcf86cd799439012',
    email: 'org@test.dev',
    role: 'organization',
  });

  test('GET /api/health returns 200 and reports database status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('VolunteerHub API');
    expect(['connected', 'disconnected', 'connecting', 'disconnecting']).toContain(
      res.body.database
    );
  });

  test('GET /api/unknown-route returns 404 JSON error', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/events rejects unauthenticated requests with 401', async () => {
    const res = await request(app).post('/api/events').send({
      title: 'Test Event',
    });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/events rejects volunteer role with 403', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${volunteerToken}`)
      .send({
        title: 'Volunteer Attempt Event',
        description: 'Volunteers should not be allowed to create events.',
        category: 'Environment',
        location: 'Bengaluru',
        startDate: '2027-01-15T09:00:00.000Z',
        endDate: '2027-01-15T12:00:00.000Z',
        capacity: 20,
      });
    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/events rejects empty title, missing fields, and negative capacity with 400', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${orgToken}`)
      .send({
        title: '',
        description: '',
        location: '',
        capacity: -10,
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Validation failed');
    expect(Array.isArray(res.body.errors)).toBe(true);
    const fields = res.body.errors.map((e) => e.field);
    expect(fields).toEqual(
      expect.arrayContaining(['title', 'description', 'category', 'location', 'startDate', 'endDate', 'capacity'])
    );
  });

  test('POST /api/events rejects endDate earlier than startDate with 400', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${orgToken}`)
      .send({
        title: 'Invalid Date Event',
        description: 'End date is before start date in this test.',
        category: 'Education',
        location: 'Pune',
        startDate: '2027-02-10T10:00:00.000Z',
        endDate: '2027-02-09T10:00:00.000Z',
        capacity: 15,
      });

    expect(res.status).toBe(400);
    expect(res.body.errors.some((e) => e.field === 'endDate')).toBe(true);
  });

  test('GET /api/events/:id rejects invalid MongoDB ObjectId with 400', async () => {
    const res = await request(app).get('/api/events/not-a-valid-id');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('PUT /api/events/:id rejects invalid MongoDB ObjectId with 400', async () => {
    const res = await request(app)
      .put('/api/events/invalid-id-123')
      .set('Authorization', `Bearer ${orgToken}`)
      .send({ title: 'Updated Title' });
    expect(res.status).toBe(400);
  });

  test('DELETE /api/events/:id rejects invalid MongoDB ObjectId with 400', async () => {
    const res = await request(app)
      .delete('/api/events/invalid-id-123')
      .set('Authorization', `Bearer ${orgToken}`);
    expect(res.status).toBe(400);
  });

  test('POST /api/registrations rejects unauthenticated requests with 401', async () => {
    const res = await request(app).post('/api/registrations').send({
      eventId: '507f1f77bcf86cd799439011',
    });
    expect(res.status).toBe(401);
  });

  test('POST /api/registrations rejects non-volunteer role with 403', async () => {
    const res = await request(app)
      .post('/api/registrations')
      .set('Authorization', `Bearer ${orgToken}`)
      .send({ eventId: '507f1f77bcf86cd799439011' });
    expect(res.status).toBe(403);
  });

  test('POST /api/registrations rejects invalid eventId with 400', async () => {
    const res = await request(app)
      .post('/api/registrations')
      .set('Authorization', `Bearer ${volunteerToken}`)
      .send({ eventId: 'not-a-valid-object-id' });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Validation failed');
  });
});
