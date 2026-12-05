# API Documentation — VolunteerHub

Base URL: `http://localhost:5000/api`

## Status Legend

- **Implemented**: Working in Task 1.
- **Starter**: Route, middleware, and controller contract wired; returns `501 Not Implemented` until database integration.
- **Planned**: Scheduled for future phases.

---

## 1. Health Check

### `GET /api/health` — **Implemented**
- **Auth**: None
- **Purpose**: Confirms API server availability and reports MongoDB connection status.
- **Example Response (`200 OK`)**:
```json
{
  "success": true,
  "status": "ok",
  "service": "VolunteerHub API",
  "environment": "development",
  "database": "disconnected",
  "timestamp": "2026-12-05T07:05:16.000Z"
}
```

---

## 2. Authentication (`/api/auth`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Starter | Public | Register a new `volunteer` or `organization` user |
| `POST` | `/api/auth/login` | Starter | Public | Authenticate user and set HttpOnly JWT cookie |
| `POST` | `/api/auth/logout` | Starter | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Starter | Authenticated | Return current authenticated user profile |

- **`POST /api/auth/register` Request Body**:
```json
{
  "name": "Aarav Mehta",
  "email": "aarav@example.com",
  "password": "StrongPassword123",
  "role": "volunteer"
}
```
- **Errors**: `400 Validation failed`, `409 Email already exists`, `501 Not Implemented` (Task 1 starter).

---

## 3. Users (`/api/users`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/users/profile` | Starter | Authenticated | Fetch user profile |
| `PUT` | `/api/users/profile` | Starter | Authenticated | Update user profile |
| `GET` | `/api/users/registrations` | Starter | `volunteer` | Fetch volunteer's registrations |

---

## 4. Organizations (`/api/organizations`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/organizations` | Starter | `organization` | Create organization profile |
| `GET` | `/api/organizations/profile` | Starter | `organization` | Get own organization profile |
| `PUT` | `/api/organizations/profile` | Starter | `organization` | Update own organization profile |
| `GET` | `/api/organizations/dashboard` | Starter | `organization` | Fetch organization event & registration stats |

---

## 5. Events (`/api/events`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/events` | Starter | Public | List published events (supports `?category=&location=&search=`) |
| `GET` | `/api/events/:id` | Starter | Public | Get single event details |
| `POST` | `/api/events` | Starter | `organization` | Create event (requires `verified` status to publish) |
| `PUT` | `/api/events/:id` | Starter | `organization` | Update own event |
| `DELETE` | `/api/events/:id` | Starter | `organization`, `admin` | Cancel or delete event |

---

## 6. Registrations (`/api/registrations`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/registrations` | Starter | `volunteer` | Register for an event (`{ "eventId": "..." }`) |
| `GET` | `/api/registrations/my` | Starter | `volunteer` | List volunteer's registrations |
| `PATCH` | `/api/registrations/:id/cancel` | Starter | `volunteer` | Cancel own registration |
| `PATCH` | `/api/registrations/:id/status` | Starter | `organization` | Approve or reject a registration (`{ "status": "approved" }`) |

---

## 7. Admin (`/api/admin`)

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | Starter | `admin` | Platform summary counts |
| `GET` | `/api/admin/users` | Starter | `admin` | List all users |
| `GET` | `/api/admin/organizations` | Starter | `admin` | List all organizations |
| `GET` | `/api/admin/events` | Starter | `admin` | List all events |
| `PATCH` | `/api/admin/organizations/:id/verify` | Starter | `admin` | Set verificationStatus (`verified` / `rejected`) |
| `PATCH` | `/api/admin/users/:id/status` | Starter | `admin` | Suspend or activate user (`isActive`) |
| `GET` | `/api/admin/reports` | Planned | `admin` | List and resolve community reports |
