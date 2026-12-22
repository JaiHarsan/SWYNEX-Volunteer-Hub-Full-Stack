const jwt = require('jsonwebtoken');
const request = require('supertest');
const env = require('../src/config/env');
const { getCookieOptions } = require('../src/services/authService');
const app = require('../src/app');

describe('VolunteerHub Auth — Cookie Options, CORS & JWT Security', () => {
  const originalNodeEnv = env.nodeEnv;

  afterEach(() => {
    env.nodeEnv = originalNodeEnv;
  });

  test('getCookieOptions returns SameSite=None, Secure=true, HttpOnly=true, Path=/ in production', () => {
    env.nodeEnv = 'production';
    const opts = getCookieOptions();
    expect(opts.httpOnly).toBe(true);
    expect(opts.secure).toBe(true);
    expect(opts.sameSite).toBe('none');
    expect(opts.path).toBe('/');
    expect(opts.maxAge).toBe(7 * 24 * 60 * 60 * 1000);
  });

  test('getCookieOptions returns SameSite=Lax, Secure=false, HttpOnly=true, Path=/ in development', () => {
    env.nodeEnv = 'development';
    const opts = getCookieOptions();
    expect(opts.httpOnly).toBe(true);
    expect(opts.secure).toBe(false);
    expect(opts.sameSite).toBe('lax');
    expect(opts.path).toBe('/');
  });

  test('POST /api/auth/logout clears the cookie with matching path and attributes', async () => {
    env.nodeEnv = 'production';
    const res = await request(app).post('/api/auth/logout');
    expect(res.status).toBe(200);
    const setCookie = res.headers['set-cookie']?.[0] || '';
    expect(setCookie).toContain(`${env.cookieName}=;`);
    expect(setCookie).toContain('Path=/');
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('Secure');
    expect(setCookie).toContain('SameSite=None');
  });

  test('OPTIONS preflight allows configured localhost origin with credentials', async () => {
    const res = await request(app)
      .options('/api/auth/me')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'GET');

    expect(res.status).toBe(204);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    expect(res.headers['access-control-allow-credentials']).toBe('true');
  });

  test('GET /api/auth/me rejects invalid and expired JWT cookies with 401', async () => {
    const invalidRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', [`${env.cookieName}=invalid.jwt.token`]);
    expect(invalidRes.status).toBe(401);

    const expiredToken = jwt.sign(
      { sub: '507f1f77bcf86cd799439011', email: 'a@b.com', role: 'volunteer' },
      env.jwtSecret,
      { expiresIn: -10 }
    );
    const expiredRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', [`${env.cookieName}=${expiredToken}`]);
    expect(expiredRes.status).toBe(401);
  });
});
