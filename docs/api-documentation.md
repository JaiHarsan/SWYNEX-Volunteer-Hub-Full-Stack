# API Documentation — VolunteerHub

Base URL: `http://localhost:5000/api`

## Status Legend

- **Implemented**: Working with MongoDB persistence & validation (Task 2).
- **Starter**: Route, middleware, and controller contract wired; returns `501 Not Implemented` until future phases.
- **Planned**: Scheduled for future phases.

---

## 1. Health Check

### `GET /api/health` — **Implemented**
- **Auth**: None
- **Purpose**: Confirms API server availability and reports the real Mongoose connection state (`connected`, `disconnected`, `connecting`, `disconnecting`).
- **Example Response (`200 OK`)**:
```json
{
  "success": true,
  "status": "ok",
  "service": "VolunteerHub API",
  "environment": "development",
  "database": "connected",
  "timestamp": "2026-12-14T12:30:00.000Z"
}
```

---

## 2. Authentication (`/api/auth`) — **Implemented (Task 2)**

Rate-limited (`30` requests per 15 minutes on `/register` and `/login`) and uses `HttpOnly`, `SameSite=Lax` JWT cookies (`vh_token`) or `Authorization: Bearer <token>`.

### `POST /api/auth/register` — **Implemented**
- **Auth**: Public
- **Request Body**:
```json
{
  "name": "GreenEarth Admin",
  "email": "org@greenearth.org",
  "password": "StrongPassword123",
  "role": "organization",
  "organizationName": "GreenEarth Initiative",
  "address": "Bengaluru, Karnataka",
  "description": "Community environmental drives."
}
```
- **Response (`201 Created`)**: Returns `{ success: true, message: "User registered successfully", data: { user, organization } }` and sets the `vh_token` cookie.
- **Errors**: `400 Validation failed`, `409 An account with this email already exists.`

### `POST /api/auth/login` — **Implemented**
- **Auth**: Public
- **Request Body**:
```json
{
  "email": "org@greenearth.org",
  "password": "StrongPassword123"
}
```
- **Response (`200 OK`)**: Sets `vh_token` cookie and returns `{ success: true, message: "Login successful", data: { user, organization } }`.
- **Errors**: `400 Validation failed`, `401 Invalid email or password.`, `403 Account suspended`.

### `POST /api/auth/logout` — **Implemented**
- **Auth**: Public
- **Response (`200 OK`)**: Clears `vh_token` cookie.

### `GET /api/auth/me` — **Implemented**
- **Auth**: Authenticated (`vh_token` cookie or Bearer token)
- **Response (`200 OK`)**: Returns current user profile (without password hash) and linked organization if applicable.

---

## 3. Events (`/api/events`) — **Implemented (Task 2 Primary Resource)**

### `GET /api/events` — **Implemented**
- **Auth**: Public
- **Query Parameters**:
  - `page` (default `1`)
  - `limit` (default `10`, max `50`)
  - `category` (exact match)
  - `location` (case-insensitive partial match)
  - `organization` (optional MongoDB ObjectId to filter by owning organization)
  - `status` (`draft`, `published`, `cancelled`, `completed`, or `all`; defaults to `published`)
  - `search` (case-insensitive match across `title`, `description`, `location`)
- **Example Request**: `GET /api/events?page=1&limit=10&location=Coimbatore`
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "data": {
    "events": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 0,
      "totalPages": 1
    }
  }
}
```

### `GET /api/events/:id` — **Implemented**
- **Auth**: Public
- **Response (`200 OK`)**: `{ success: true, data: { event } }`
- **Errors**: `400 Invalid id format`, `404 Event not found`.

### `POST /api/events` — **Implemented**
- **Auth**: Authenticated (`organization` role required)
- **Business Rule**: Only organizations with `verificationStatus: "verified"` may set `status: "published"`. Unverified organizations may save events as `"draft"`.
- **Example Request Body**:
```json
{
  "title": "Community Clean-up Drive",
  "description": "A community initiative to clean public spaces and sort recyclables.",
  "category": "Environment",
  "location": "Coimbatore",
  "startDate": "2027-01-15T09:00:00.000Z",
  "endDate": "2027-01-15T13:00:00.000Z",
  "capacity": 50,
  "status": "published"
}
```
- **Response (`201 Created`)**: `{ success: true, message: "Event created successfully", data: { event } }`
- **Validation Error (`400 Bad Request`)**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "title", "message": "Event title must be at least 3 characters." }
  ]
}
```
- **Authorization Errors**: `401 Authentication required`, `403` (wrong role or unverified org attempting to publish).

### `PUT /api/events/:id` — **Implemented**
- **Auth**: Authenticated (`organization` role, must own the event)
- **Request Body**: Any subset of `title`, `description`, `category`, `location`, `startDate`, `endDate`, `capacity`, `imageUrl`, `status`. Protected fields (`organization`, `registrationCount`) are ignored.
- **Response (`200 OK`)**: `{ success: true, message: "Event updated successfully", data: { event } }`
- **Errors**: `400 Validation failed` / `Invalid id format`, `401`, `403` (not owner or unverified publish), `404 Event not found`.

### `DELETE /api/events/:id` — **Implemented**
- **Auth**: Authenticated (`organization` owner or `admin`)
- **Behavior**: Removes dependent `Registration` records for the event and deletes the event document from MongoDB.
- **Response (`200 OK`)**: `{ success: true, message: "Event deleted successfully" }`
- **Errors**: `400 Invalid id format`, `401`, `403`, `404 Event not found`.

---

## 4. Event Registrations (`/api/registrations`) — **Implemented**

| Method | Endpoint | Status | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/registrations` | Implemented | `volunteer` | Register for a published event (`{ "eventId": "...", "notes": "..." }`); atomically enforces capacity |
| `GET` | `/api/registrations/my` | Implemented | `volunteer` | List authenticated volunteer's registrations |
| `GET` | `/api/registrations/organization` | Implemented | `organization` | List registrations for the organization's events |
| `GET` | `/api/registrations/:id` | Implemented | `volunteer`, `organization`, `admin` | Get single registration with ownership/role check |
| `DELETE` | `/api/registrations/:id` | Implemented | `volunteer` | Cancel own registration and decrement event `registrationCount` |
| `PATCH` | `/api/registrations/:id/cancel` | Implemented | `volunteer` | Alias to cancel own registration |
| `PATCH` | `/api/registrations/:id/status` | Implemented | `organization` | Approve or reject a registration (`{ "status": "approved" \| "rejected" }`) |

## 5. Starter & Planned Endpoints

- **Users (`/api/users`)**: `GET /profile`, `PUT /profile`, `GET /registrations` — **Starter (`501`)**
- **Organizations (`/api/organizations`)**: `POST /`, `GET /profile`, `PUT /profile`, `GET /dashboard` — **Starter (`501`)**
- **Admin (`/api/admin`)**: `GET /dashboard`, `GET /users`, `GET /organizations`, `GET /events`, `PATCH /organizations/:id/verify`, `PATCH /users/:id/status` — **Starter (`501`)**
- **Reports (`/api/admin/reports`)**: **Planned**

---

## 5. Postman Testing Guide

1. Import [docs/postman-collection.json](postman-collection.json) into Postman.
2. Set the collection variable `baseUrl` to `http://localhost:5000/api`.
3. Run **Health Check** -> **Register Organization** (Postman automatically stores the `vh_token` HttpOnly cookie).
4. Note: To test `status: "published"` event creation, ensure your test organization's `verificationStatus` is `"verified"` in MongoDB Atlas (or omit `status` / use `"draft"`).
5. Run **Create Event**, **List Events**, **Get Event By ID**, **Update Event**, and **Delete Event**.
