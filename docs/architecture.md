# System Architecture — VolunteerHub

## 1. Project Overview

**VolunteerHub** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) community volunteer coordination platform built for **SWYNEX Technologies Internship – Task 1**. It connects volunteers with verified organizations across environmental, educational, healthcare, and community support initiatives.

## 2. Problem Statement

Local volunteering initiatives often suffer from fragmented coordination tools, lack of organizer verification, and manual attendance/capacity tracking. Volunteers need a reliable way to discover legitimate events, while organizations need structured registration management.

## 3. Proposed Solution

VolunteerHub provides a unified web application with three role-specific portals (**Volunteer**, **Organization**, **Administrator**), backed by a RESTful Node.js/Express API and MongoDB Atlas database.

## 4. Architectural Goals

- **Clarity & Maintainability**: Clean separation of concerns so any team member (including junior engineers) can trace requests end-to-end.
- **Security by Design**: Role-based access control (RBAC), password hashing, and secure cookie handling built into the core middleware.
- **Incremental Delivery**: Task 1 delivers an interactive frontend prototype and modular backend starter that can be connected endpoint-by-endpoint in Phases 2–6.

## 5. Technology Selection and Justification

| Layer | Technology | Purpose & Justification |
| :--- | :--- | :--- |
| **Frontend UI** | React.js + Vite | Component-based UI with fast HMR development and optimized production bundling. |
| **Styling** | Tailwind CSS | Utility-first styling for consistent spacing, accessible contrast, and responsive layouts without custom CSS bloat. |
| **Routing** | React Router DOM | Client-side navigation with nested layouts and role-protected route wrappers. |
| **HTTP Client** | Axios | Pre-configured API client supporting `withCredentials` for cookie-based JWT auth. |
| **Icons** | Lucide React | Lightweight, consistent, tree-shakeable icon set. |
| **Backend** | Node.js + Express.js | Non-blocking JavaScript runtime and minimal, structured REST API framework. |
| **Database** | MongoDB Atlas + Mongoose | Document database well-suited for event/organization/registration models with schema validation and indexing. |
| **Security** | JWT, bcryptjs, Helmet, CORS | Stateless token verification, salted password hashing, HTTP security headers, and controlled cross-origin access. |

**Why MERN?** Using JavaScript across both client and server reduces context switching, shares JSON data structures naturally, and allows rapid full-stack iteration.

## 6. Three-Layer Architecture

1. **Presentation Layer (`client/`)**: React SPA handling UI rendering, form validation, routing, and prototype state.
2. **Application / API Layer (`server/`)**: Express REST API handling authentication, authorization, business rules, and validation.
3. **Data Layer (MongoDB Atlas)**: Persistent document storage with Mongoose schemas, unique constraints, and indexes.

## 7. Frontend Architecture

- **Layouts**: `PublicLayout` (Navbar + Footer) and `DashboardLayout` (responsive role-aware sidebar + top bar).
- **State Management**:
  - `AuthContext`: Manages demonstration user session.
  - `DataContext`: Manages prototype events, organizations, registrations, users, and reports.
  - `ToastContext`: Global accessible feedback notifications.
- **Service Layer**: `client/src/services/api.js` encapsulates Axios configuration (`VITE_API_BASE_URL`) for backend integration.

## 8. Backend Architecture

Requests follow a strict unidirectional flow:

`Routes -> Middleware -> Controllers -> Services -> Models -> MongoDB`

- **Routes (`server/src/routes/`)**: Map HTTP endpoints and attach auth/role/validation middleware.
- **Middleware (`server/src/middleware/`)**: `authenticate`, `authorizeRoles`, `validateBody`, `notFoundHandler`, `errorHandler`.
- **Controllers (`server/src/controllers/`)**: Extract request parameters and return standardized JSON responses.
- **Services (`server/src/services/`)**: Encapsulate reusable business logic and Mongoose queries.
- **Models (`server/src/models/`)**: Define schemas, hooks, and indexes.

## 9. API Communication

- JSON over HTTPS/HTTP under the `/api` prefix.
- `GET /api/health` is active in Task 1 to verify server status and database connectivity.
- Starter endpoints return `501 Not Implemented` with clear phase metadata until database integration is completed.

## 10. Database Architecture

Five core Mongoose collections: `User`, `Organization`, `Event`, `Registration`, and `Report`. Relationships use `ObjectId` references (`ref`) with compound unique indexes to enforce business rules (e.g., preventing duplicate event registrations).

## 11. Authentication Architecture

- Passwords are hashed before saving using `bcryptjs` (salt rounds = 12).
- On login, the server issues a signed JWT stored in an `HttpOnly`, `SameSite` cookie (and optionally accepted via `Authorization: Bearer <token>`).
- `authenticate` middleware verifies the token and attaches `req.user`.

## 12. Authorization Architecture

- `authorizeRoles(...allowedRoles)` checks `req.user.role` against route requirements (`volunteer`, `organization`, `admin`).
- Resource ownership checks (e.g., an organization editing only its own events) are enforced at the service/controller layer.

## 13. Request-Response Lifecycle

1. Client sends HTTP request with credentials.
2. `helmet` and `cors` process headers; `express.json` parses body; `cookie-parser` reads cookies.
3. Router matches `/api/...` path and runs `authenticate`, `authorizeRoles`, and `validateBody`.
4. Controller calls Service -> Model -> MongoDB.
5. Success response is returned, or errors are forwarded to `errorHandler`.

## 14. Error-Handling Approach

- Custom `ApiError` class for operational errors (`400`, `401`, `403`, `404`, `409`, `501`).
- `asyncHandler` wrapper avoids repetitive `try/catch` blocks.
- Centralized `errorHandler` normalizes Mongoose `ValidationError`, `CastError`, and duplicate key (`11000`) errors.

## 15. Scalability Considerations

- Indexed queries on `Event` (`status`, `startDate`, `category`, `location`) and `Registration` (`event`, `volunteer`).
- Stateless JWT authentication allows horizontal scaling of Express instances behind a load balancer.
- Pagination (`page`, `limit`) planned for `GET /api/events` and admin tables.

## 16. Security Considerations

- No secrets in source control; `.env.example` provides safe templates.
- `password` field has `select: false` in `User` schema so hashes are never returned by default.
- Input validation before controller execution and `10kb` JSON body limit.

## 17. Deployment Architecture

- **Frontend**: Static build (`npm run build`) deployable to Vercel, Netlify, or Cloudflare Pages.
- **Backend**: Node.js service deployable to Render, Railway, or a container platform.
- **Database**: Managed MongoDB Atlas cluster.

## 18. Limitations (Task 1)

- Frontend interactions currently run against in-memory mock data (`DataContext`).
- Backend business endpoints (Auth, Events, Registrations, Admin) are starter contracts (`501`) pending Phases 2–6.

## 19. Future Improvements

- Full MongoDB Atlas CRUD integration, email notifications for registration approvals, attendance QR check-in, and automated test suites (Vitest + Supertest).
