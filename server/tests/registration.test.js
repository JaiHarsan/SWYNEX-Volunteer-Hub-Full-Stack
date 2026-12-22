const dns = require('dns');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const env = require('../src/config/env');
const { disconnectDB } = require('../src/config/db');
const User = require('../src/models/User');
const Organization = require('../src/models/Organization');
const Event = require('../src/models/Event');
const Registration = require('../src/models/Registration');

describe('VolunteerHub API — Event Registration Persistence', () => {
  let dbConnected = false;
  let orgCookie = '';
  let volunteerCookie1 = '';
  let volunteerCookie2 = '';
  let publishedEventId = '';
  let draftEventId = '';
  let createdRegistrationId = '';

  const testEmails = [
    'reg-test-org@volunteerhub.test',
    'reg-test-vol1@volunteerhub.test',
    'reg-test-vol2@volunteerhub.test',
  ];

  beforeAll(async () => {
    try {
      if (env.mongodbUri && env.mongodbUri.startsWith('mongodb+srv://')) {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
      }
      await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 12000 });
      dbConnected = mongoose.connection.readyState === 1;
    } catch (err) {
      dbConnected = false;
      await disconnectDB();
      console.warn(`[DB Test Notice] MongoDB Atlas unreachable: ${err.message}`);
    }
  }, 20000);

  afterAll(async () => {
    if (dbConnected) {
      const users = await User.find({ email: { $in: testEmails } });
      const userIds = users.map((u) => u._id);
      const orgs = await Organization.find({ user: { $in: userIds } });
      const orgIds = orgs.map((o) => o._id);
      const events = await Event.find({ organization: { $in: orgIds } });
      const eventIds = events.map((e) => e._id);
      await Registration.deleteMany({
        $or: [{ event: { $in: eventIds } }, { volunteer: { $in: userIds } }],
      });
      await Event.deleteMany({ _id: { $in: eventIds } });
      await Organization.deleteMany({ _id: { $in: orgIds } });
      await User.deleteMany({ _id: { $in: userIds } });
    }
    await disconnectDB();
  });

  const skipIfNoDb = () => !dbConnected;

  test('Sets up organization, volunteers, published event (capacity 1), and draft event', async () => {
    if (skipIfNoDb()) return;

    const orgRes = await request(app).post('/api/auth/register').send({
      name: 'Reg Test Org',
      email: testEmails[0],
      password: 'Password123!',
      role: 'organization',
      organizationName: 'Reg Test Foundation',
      address: 'Chennai',
    });
    expect(orgRes.status).toBe(201);
    orgCookie = orgRes.headers['set-cookie'];

    const v1Res = await request(app).post('/api/auth/register').send({
      name: 'Reg Volunteer One',
      email: testEmails[1],
      password: 'Password123!',
      role: 'volunteer',
    });
    expect(v1Res.status).toBe(201);
    volunteerCookie1 = v1Res.headers['set-cookie'];

    const v2Res = await request(app).post('/api/auth/register').send({
      name: 'Reg Volunteer Two',
      email: testEmails[2],
      password: 'Password123!',
      role: 'volunteer',
    });
    expect(v2Res.status).toBe(201);
    volunteerCookie2 = v2Res.headers['set-cookie'];

    const pubEvt = await request(app)
      .post('/api/events')
      .set('Cookie', orgCookie)
      .send({
        title: 'Registration Capacity Test Event',
        description: 'Testing volunteer registration and capacity enforcement.',
        category: 'Community Support',
        location: 'Chennai',
        startDate: '2027-03-01T09:00:00.000Z',
        endDate: '2027-03-01T13:00:00.000Z',
        capacity: 1,
        status: 'published',
      });
    expect(pubEvt.status).toBe(201);
    publishedEventId = pubEvt.body.data.event._id;

    const draftEvt = await request(app)
      .post('/api/events')
      .set('Cookie', orgCookie)
      .send({
        title: 'Draft Event Registration Test',
        description: 'Volunteers must not be able to register for draft events.',
        category: 'Education',
        location: 'Chennai',
        startDate: '2027-03-02T09:00:00.000Z',
        endDate: '2027-03-02T13:00:00.000Z',
        capacity: 10,
        status: 'draft',
      });
    expect(draftEvt.status).toBe(201);
    draftEventId = draftEvt.body.data.event._id;
  }, 25000);

  test('Registers volunteer successfully and updates Event registrationCount in MongoDB', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app)
      .post('/api/registrations')
      .set('Cookie', volunteerCookie1)
      .send({ eventId: publishedEventId, notes: 'Excited to participate' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    createdRegistrationId = res.body.data.registration._id;

    const updatedEvent = await Event.findById(publishedEventId);
    expect(updatedEvent.registrationCount).toBe(1);
  });

  test('Prevents duplicate registration for same volunteer and event with 409', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app)
      .post('/api/registrations')
      .set('Cookie', volunteerCookie1)
      .send({ eventId: publishedEventId });

    expect(res.status).toBe(409);
  });

  test('Rejects registration when event capacity is full with 409', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app)
      .post('/api/registrations')
      .set('Cookie', volunteerCookie2)
      .send({ eventId: publishedEventId });

    expect(res.status).toBe(409);
  });

  test('Rejects registration for nonexistent event (404) and unpublished event (400)', async () => {
    if (skipIfNoDb()) return;

    const missing = await request(app)
      .post('/api/registrations')
      .set('Cookie', volunteerCookie2)
      .send({ eventId: '507f1f77bcf86cd799439099' });
    expect(missing.status).toBe(404);

    const draft = await request(app)
      .post('/api/registrations')
      .set('Cookie', volunteerCookie2)
      .send({ eventId: draftEventId });
    expect(draft.status).toBe(400);
  });

  test('Retrieves volunteer registrations and blocks cross-volunteer access (403)', async () => {
    if (skipIfNoDb()) return;

    const myRes = await request(app)
      .get('/api/registrations/my')
      .set('Cookie', volunteerCookie1);
    expect(myRes.status).toBe(200);
    expect(myRes.body.data.registrations.some((r) => r._id === createdRegistrationId)).toBe(true);

    const detailRes = await request(app)
      .get(`/api/registrations/${createdRegistrationId}`)
      .set('Cookie', volunteerCookie1);
    expect(detailRes.status).toBe(200);

    const forbiddenRes = await request(app)
      .get(`/api/registrations/${createdRegistrationId}`)
      .set('Cookie', volunteerCookie2);
    expect(forbiddenRes.status).toBe(403);

    const orgListRes = await request(app)
      .get('/api/registrations/organization')
      .set('Cookie', orgCookie);
    expect(orgListRes.status).toBe(200);
    expect(orgListRes.body.data.registrations.some((r) => r._id === createdRegistrationId)).toBe(
      true
    );
  }, 15000);

  test('Cancels registration via DELETE /api/registrations/:id and frees event capacity', async () => {
    if (skipIfNoDb()) return;

    const cancelRes = await request(app)
      .delete(`/api/registrations/${createdRegistrationId}`)
      .set('Cookie', volunteerCookie1);
    expect(cancelRes.status).toBe(200);
    expect(cancelRes.body.data.registration.status).toBe('cancelled');

    const updatedEvent = await Event.findById(publishedEventId);
    expect(updatedEvent.registrationCount).toBe(0);
  });
});
