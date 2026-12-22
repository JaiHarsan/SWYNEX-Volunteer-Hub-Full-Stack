const dns = require('dns');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const env = require('../src/config/env');
const { disconnectDB } = require('../src/config/db');
const User = require('../src/models/User');
const Organization = require('../src/models/Organization');
const Event = require('../src/models/Event');

describe('VolunteerHub API — Auth & Event MongoDB Persistence', () => {
  let dbConnected = false;
  let verifiedOrgCookie = '';
  let unverifiedOrgCookie = '';
  let otherOrgCookie = '';
  let createdEventId = '';

  const testEmails = [
    'test-verified-org@volunteerhub.test',
    'test-unverified-org@volunteerhub.test',
    'test-other-org@volunteerhub.test',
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
      console.warn(`[DB Test Notice] MongoDB Atlas unreachable (check IP whitelist): ${err.message}`);
    }
  }, 20000);

  afterAll(async () => {
    if (dbConnected) {
      const users = await User.find({ email: { $in: testEmails } });
      const userIds = users.map((u) => u._id);
      const orgs = await Organization.find({ user: { $in: userIds } });
      const orgIds = orgs.map((o) => o._id);
      await Event.deleteMany({ organization: { $in: orgIds } });
      await Organization.deleteMany({ _id: { $in: orgIds } });
      await User.deleteMany({ _id: { $in: userIds } });
    }
    await disconnectDB();
  });

  const skipIfNoDb = () => !dbConnected;

  test('Registers verified, unverified, and secondary organization accounts', async () => {
    if (skipIfNoDb()) return;

    const r1 = await request(app).post('/api/auth/register').send({
      name: 'Verified Org Owner',
      email: testEmails[0],
      password: 'Password123!',
      role: 'organization',
      organizationName: 'Test Verified Org',
      address: 'Bengaluru',
    });
    expect(r1.status).toBe(201);
    expect(r1.body.data.user.password).toBeUndefined();
    verifiedOrgCookie = r1.headers['set-cookie'];

    // Promote first org to verified in DB for publishing tests
    await Organization.findByIdAndUpdate(r1.body.data.organization._id, {
      verificationStatus: 'verified',
    });

    const r2 = await request(app).post('/api/auth/register').send({
      name: 'Unverified Org Owner',
      email: testEmails[1],
      password: 'Password123!',
      role: 'organization',
      organizationName: 'Test Pending Org',
      address: 'Pune',
    });
    expect(r2.status).toBe(201);
    unverifiedOrgCookie = r2.headers['set-cookie'];
    await Organization.findByIdAndUpdate(r2.body.data.organization._id, {
      verificationStatus: 'pending',
    });

    const r3 = await request(app).post('/api/auth/register').send({
      name: 'Other Org Owner',
      email: testEmails[2],
      password: 'Password123!',
      role: 'organization',
      organizationName: 'Test Other Org',
      address: 'Mumbai',
    });
    expect(r3.status).toBe(201);
    otherOrgCookie = r3.headers['set-cookie'];
  }, 20000);

  test('Rejects publishing by an unverified organization with 403', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app)
      .post('/api/events')
      .set('Cookie', unverifiedOrgCookie)
      .send({
        title: 'Unauthorized Publish Attempt',
        description: 'Unverified organizations must not be allowed to publish events.',
        category: 'Community Support',
        location: 'Pune',
        startDate: '2027-01-20T09:00:00.000Z',
        endDate: '2027-01-20T12:00:00.000Z',
        capacity: 30,
        status: 'published',
      });

    expect(res.status).toBe(403);
  });

  test('Creates an event in MongoDB and verifies persistence', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app)
      .post('/api/events')
      .set('Cookie', verifiedOrgCookie)
      .send({
        title: 'Community Clean-up Drive',
        description: 'A community initiative to clean public parks and sort recyclables.',
        category: 'Environment',
        location: 'Coimbatore',
        startDate: '2027-01-15T09:00:00.000Z',
        endDate: '2027-01-15T13:00:00.000Z',
        capacity: 50,
        status: 'published',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    createdEventId = res.body.data.event._id;

    const persisted = await Event.findById(createdEventId);
    expect(persisted).not.toBeNull();
    expect(persisted.title).toBe('Community Clean-up Drive');
  });

  test('Retrieves paginated and filtered events from MongoDB', async () => {
    if (skipIfNoDb()) return;

    const res = await request(app).get('/api/events?page=1&limit=10&location=Coimbatore');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.events.some((e) => e._id === createdEventId)).toBe(true);
  });

  test('Retrieves single event by ID and returns 404 for missing ID', async () => {
    if (skipIfNoDb()) return;

    const found = await request(app).get(`/api/events/${createdEventId}`);
    expect(found.status).toBe(200);
    expect(found.body.data.event._id).toBe(createdEventId);

    const missing = await request(app).get('/api/events/507f1f77bcf86cd799439099');
    expect(missing.status).toBe(404);
  });

  test('Rejects update from non-owner organization with 403 and allows owner update', async () => {
    if (skipIfNoDb()) return;

    const forbidden = await request(app)
      .put(`/api/events/${createdEventId}`)
      .set('Cookie', otherOrgCookie)
      .send({ title: 'Hijacked Title' });
    expect(forbidden.status).toBe(403);

    const updated = await request(app)
      .put(`/api/events/${createdEventId}`)
      .set('Cookie', verifiedOrgCookie)
      .send({ title: 'Updated Clean-up Drive', capacity: 60 });
    expect(updated.status).toBe(200);
    expect(updated.body.data.event.title).toBe('Updated Clean-up Drive');
    expect(updated.body.data.event.capacity).toBe(60);

    const persisted = await Event.findById(createdEventId);
    expect(persisted.title).toBe('Updated Clean-up Drive');
  }, 15000);

  test('Rejects delete from non-owner organization and deletes when owner requests', async () => {
    if (skipIfNoDb()) return;

    const forbidden = await request(app)
      .delete(`/api/events/${createdEventId}`)
      .set('Cookie', otherOrgCookie);
    expect(forbidden.status).toBe(403);

    const deleted = await request(app)
      .delete(`/api/events/${createdEventId}`)
      .set('Cookie', verifiedOrgCookie);
    expect(deleted.status).toBe(200);

    const checkGone = await Event.findById(createdEventId);
    expect(checkGone).toBeNull();
  }, 15000);
});
