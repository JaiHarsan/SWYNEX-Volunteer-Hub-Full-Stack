# VolunteerHub — Community Volunteer Coordination Platform

**SWYNEX Technologies Internship – Task 1: Project Architecture & Starter Repository**

VolunteerHub is a web-based community volunteering platform that connects volunteers with verified organizations conducting social, educational, environmental, healthcare, and neighborhood support initiatives.

---

## Problem Statement

Community volunteering efforts frequently rely on fragmented spreadsheets, manual forms, and unverified social media posts. Volunteers struggle to discover reliable local opportunities, organizations lack structured capacity and registration management, and platforms need administrative oversight to verify organizers.

## Project Objectives

- Enable volunteers to discover, filter, and register for community events.
- Enable organizations to create events, enforce capacity limits, and review volunteer applications.
- Restrict event publishing to administrator-verified organizations.
- Provide administrators with oversight of users, organization verifications, events, and reports.
- Establish a clean, modular MERN codebase and complete technical documentation.

---

## User Roles

1. **Volunteer**: Browse events, register, track approval status, cancel registrations, and view history.
2. **Organization**: Manage profile, create/edit events, and approve/reject volunteer registrations.
3. **Administrator**: Verify organizations, monitor events, suspend/activate accounts, and review reports.

---

## Technology Stack

- **Frontend**: React.js (JavaScript), Vite, Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend**: Node.js, Express.js (JavaScript), Mongoose, MongoDB Atlas, JWT, bcryptjs, Helmet, CORS, cookie-parser, dotenv
- **Documentation**: Markdown & Mermaid diagrams

---

## Architecture Overview

VolunteerHub follows a three-layer architecture:
- **Client (`client/`)**: React SPA with `AuthContext`, `DataContext` (prototype mock data), `ToastContext`, and a pre-configured Axios client (`src/services/api.js`).
- **Server (`server/`)**: Modular Express API following `Routes -> Middleware -> Controllers -> Services -> Models -> MongoDB`.
- **Database**: MongoDB Atlas with 5 Mongoose schemas (`User`, `Organization`, `Event`, `Registration`, `Report`).

---

## Folder Structure

```text
SWYNEX-VolunteerHub/
├── client/                 # React + Vite + Tailwind frontend prototype
├── server/                 # Express + Mongoose backend starter
├── docs/                   # Architecture, requirements, DB, API, security docs
│   └── diagrams/           # Mermaid system, ERD, and flow diagrams
├── screenshots/            # Application screenshots directory
├── .gitignore
├── package.json            # Root convenience scripts
├── README.md
└── TASK-1-CHECKLIST.md
```

---

## Installation & Environment Setup

### 1. Install Dependencies

From the project root:
```bash
npm run install:all
```
Or install separately:
```bash
cd client && npm install
cd ../server && npm install
```

### 2. Configure Environment Variables

**Frontend (`client/.env`)**:
```bash
cp client/.env.example client/.env
```
Default `VITE_API_BASE_URL=http://localhost:5000/api`.

**Backend (`server/.env`)**:
```bash
cp server/.env.example server/.env
```
Update `MONGODB_URI` with your MongoDB Atlas connection string and `JWT_SECRET` with a strong random secret.

---

## Running the Project Locally

### Run Frontend Prototype
```bash
npm run dev:client
```
Opens at `http://localhost:5173`.

### Run Backend Starter
```bash
npm run dev:server
```
Runs at `http://localhost:5000`.

### Test API Health Check
```bash
curl http://localhost:5000/api/health
```

---

## Current Implementation Status (Task 1)

- **Frontend**: Interactive prototype complete using structured mock data (`client/src/data/mockData.js`) and React Context state.
- **Backend**: Express app, security middleware, Mongoose schemas, validators, and `GET /api/health` implemented. Feature endpoints are wired as starter contracts returning `501 Not Implemented` until Phases 2–6.
- **Deployment**: Local development only (not yet deployed to production).

---

## Documentation Links

- [Requirements Specification](docs/requirements.md)
- [System Architecture](docs/architecture.md)
- [Database Design](docs/database-design.md)
- [API Documentation](docs/api-documentation.md)
- [Frontend Design](docs/frontend-design.md)
- [Security Design](docs/security-design.md)
- [Implementation Roadmap](docs/implementation-roadmap.md)
- [LinkedIn Demo Script & Post Draft](docs/linkedin-demo-script.md)
- [Task 1 Checklist](TASK-1-CHECKLIST.md)

### Diagrams
- [System Architecture Diagram](docs/diagrams/system-architecture.md)
- [Database ERD](docs/diagrams/database-erd.md)
- [Authentication Flow](docs/diagrams/authentication-flow.md)
- [Volunteer Registration Flow](docs/diagrams/volunteer-registration-flow.md)
- [Event Management Flow](docs/diagrams/event-management-flow.md)
- [Organization Verification Flow](docs/diagrams/organization-verification-flow.md)

---

## Screenshots

See [screenshots/README.md](screenshots/README.md) for the list of recommended screenshots to capture from your local run before submission.

---

## Future Enhancements

- Connect Auth, Organization, Event, Registration, and Admin endpoints to MongoDB Atlas (Phases 2–6).
- Add automated backend/frontend test suites and rate limiting (Phase 7).
- Deploy frontend and backend to cloud hosting (Phase 8).

---

## Contribution Guidelines

1. Create a feature branch from `main`.
2. Follow the existing modular folder structure and JavaScript conventions.
3. Keep documentation synchronized with code changes.
4. Never commit `.env` files or secrets.

## License

MIT License (placeholder — update as required by SWYNEX Technologies).
