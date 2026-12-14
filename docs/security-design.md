# Security Design — VolunteerHub

## 1. Authentication & Token Storage

- **JWT Authentication**: Tokens are signed using `JWT_SECRET` with a configurable expiration (`JWT_EXPIRES_IN=7d`).
- **HttpOnly Cookies**: In production, JWTs are stored in `HttpOnly`, `Secure`, `SameSite=Lax` cookies (`vh_token`) to mitigate XSS token theft.
- **Password Storage**: Passwords are never stored in plaintext. `UserSchema.pre('save')` hashes passwords using `bcryptjs` with 12 salt rounds, and `password` has `select: false`.

## 2. Authorization & Resource Ownership

- **Authentication Middleware (`authenticate`)**: Verifies the JWT and populates `req.user`.
- **RBAC Middleware (`authorizeRoles`)**: Restricts endpoints by role (`volunteer`, `organization`, `admin`).
- **Ownership Checks**: Organizations may only modify their own events and registrations belonging to their events; volunteers may only cancel their own registrations.

## 3. Input Validation & Sanitization

- Request bodies are validated via `validateBody` middleware and route ObjectId params via `validateObjectId` before reaching controllers.
- `sanitizeInput` middleware strips keys starting with `$` or containing `.` from `req.body` and `req.query` to prevent MongoDB operator injection.
- Express JSON body size is capped at `10kb` (`express.json({ limit: '10kb' })`) to reduce payload abuse.
- Mongoose schema validation enforces types, lengths, enums, and date ordering.

## 4. HTTP Security, CORS & Rate Limiting

- **`helmet`**: Sets secure HTTP response headers.
- **`cors`**: Configured with `origin: env.clientUrl` and `credentials: true` so cookies are only accepted from the trusted frontend origin.
- **`express-rate-limit`**: Limits `/api/auth/login` and `/api/auth/register` to 30 requests per 15-minute window to mitigate brute-force attempts.

## 5. Secrets & Environment Variables

- Real credentials (`MONGODB_URI`, `JWT_SECRET`) are stored only in `.env` files, which are excluded via `.gitignore`.
- `.env.example` files contain safe placeholder values only.

## 6. Recommended Production Hardening (Phase 7)

- Add `express-rate-limit` on `/api/auth/login` and `/api/auth/register` to prevent brute-force attempts.
- Add `express-mongo-sanitize` to strip `$` and `.` operators from user input.
- Enable HTTPS termination and set `cookie.secure = true` in production.
