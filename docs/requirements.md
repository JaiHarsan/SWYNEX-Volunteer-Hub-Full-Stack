# Software Requirements Specification — VolunteerHub

## 1. Introduction

**VolunteerHub** is a web-based community volunteer coordination platform developed as **SWYNEX Technologies Internship – Task 1**. It provides a centralized system for volunteers, community organizations, and platform administrators to coordinate local social, educational, and environmental initiatives.

## 2. Problem Statement

Community volunteering efforts often rely on disconnected spreadsheets, messaging groups, and manual sign-up forms. This leads to:
- Volunteers struggling to find verified, up-to-date local opportunities.
- Organizations lacking structured capacity tracking and applicant approval workflows.
- No centralized oversight to verify legitimate organizations or handle community reports.

## 3. Project Objectives

1. Provide a clean discovery interface for volunteers to search and filter upcoming events.
2. Enable organizations to create events, define capacity limits, and manage volunteer registrations.
3. Enforce organization verification before events can be published.
4. Provide administrators with tools to monitor users, verify organizations, and review reports.
5. Establish a modular MERN architecture ready for incremental production implementation.

## 4. Target Users & User Roles

| Role | Description | Primary Goals |
| :--- | :--- | :--- |
| **Volunteer** | Community members seeking volunteering opportunities | Discover events, register, track approval status, view participation history |
| **Organization** | Non-profits, NGOs, and civic groups hosting events | Verify organization profile, publish events, approve/reject registrations |
| **Administrator** | Platform moderators and operations team | Verify organizations, monitor events, manage user status, resolve reports |

## 5. Functional Requirements

### 5.1 Public & Authentication
- **FR-1**: Public visitors can view the landing page, browse published events, filter by category/location, and inspect event details.
- **FR-2**: Users can register as either a Volunteer or an Organization.
- **FR-3**: Users can log in and receive role-appropriate dashboard access.

### 5.2 Volunteer Workflows
- **FR-4**: Volunteers can register for published events that have remaining capacity.
- **FR-5**: Volunteers cannot register for the same event twice while an active registration exists.
- **FR-6**: Volunteers can view active registrations, registration details, history, and cancel active registrations.

### 5.3 Organization Workflows
- **FR-7**: Organizations can update their profile and view their verification status (`pending`, `verified`, `rejected`).
- **FR-8**: Only `verified` organizations may publish events (`published`); unverified organizations save events as `draft`.
- **FR-9**: Organizations can create/edit their own events and approve or reject volunteer registrations.

### 5.4 Administrator Workflows
- **FR-10**: Administrators can view platform-wide metrics (users, organizations, events, pending verifications).
- **FR-11**: Administrators can approve or reject organization verification requests.
- **FR-12**: Administrators can suspend or reactivate user accounts and resolve or dismiss community reports.

## 6. Non-Functional Requirements

- **NFR-1 (Usability & Accessibility)**: Responsive layout across desktop, tablet, and mobile; semantic HTML; keyboard-accessible controls and clear focus states.
- **NFR-2 (Security)**: Password hashing with `bcryptjs`, JWT authentication via HttpOnly cookies, Helmet security headers, and strict role-based access control.
- **NFR-3 (Maintainability)**: Layered backend (`Routes -> Middleware -> Controllers -> Services -> Models`) and modular React components.
- **NFR-4 (Data Integrity)**: Unique email constraints, compound unique index on `(event, volunteer)` registrations, and atomic capacity checks.

## 7. Use Cases

1. **UC-1: Volunteer Event Registration** — Volunteer browses `/events`, opens an event, submits optional notes, and receives a `pending` registration.
2. **UC-2: Organization Verification** — Organization registers -> Admin reviews organization in `/admin/verifications` -> Admin sets status to `verified` -> Organization can now publish events.
3. **UC-3: Registration Review** — Organization opens `/organization/registrations` and approves or rejects pending volunteer applications.

## 8. Assumptions & Constraints

- **Task 1 Scope**: The frontend operates in **Interactive Prototype Mode** using structured mock data (`client/src/data/mockData.js`), while the backend provides the Express foundation, Mongoose schemas, middleware, and `GET /api/health`.
- **No Production Secrets**: Environment variables are templated in `.env.example` files; real MongoDB Atlas credentials are supplied locally by the developer.
