# VolunteerHub Backend Starter

Modular Express.js + Mongoose backend starter for **VolunteerHub** (SWYNEX Technologies Internship – Task 1).

## Architecture

Requests follow a layered flow:

`Routes -> Middleware -> Controllers -> Services -> Models -> MongoDB`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGODB_URI` and `JWT_SECRET` with your own values.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Verify the health endpoint:
   ```bash
   curl http://localhost:5000/api/health
   ```

## Current Task 1 Scope

- **Implemented:** Express app setup, security middleware (`helmet`, `cors`, `cookie-parser`), centralized error handling, `GET /api/health`, Mongoose schemas (`User`, `Organization`, `Event`, `Registration`, `Report`), JWT/RBAC middleware structure, and request validators.
- **Starter Endpoints:** Auth, User, Organization, Event, Registration, and Admin route/controller contracts are defined and return `501 Not Implemented` until database integration in Phases 2–6.
