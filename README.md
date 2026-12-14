
# VolunteerHub – Community Volunteer Coordination Platform



## 1. Project Overview

VolunteerHub is a web-based community volunteering platform that connects volunteers with verified organizations conducting social, educational, environmental, healthcare, and neighborhood support initiatives.

The platform provides a centralized system where volunteers can discover opportunities, organizations can manage volunteering events, and administrators can oversee platform activities.

## 2. Problem Statement

Community volunteering activities frequently rely on fragmented spreadsheets, manual forms, and unverified social media posts.

This creates several challenges:

- Volunteers struggle to discover reliable volunteering opportunities.
- Organizations face difficulties managing registrations and event capacity.
- Manual registration processes make approval and tracking difficult.
- Unverified organizers can publish misleading opportunities.
- Administrators lack a centralized system to monitor platform activities.

VolunteerHub aims to address these challenges through a structured volunteering coordination platform.

## 3. Project Objectives

- Enable volunteers to discover, filter, and register for community events.
- Allow organizations to create and manage volunteering events.
- Enforce event capacity limits.
- Allow organizations to approve or reject volunteer registrations.
- Restrict event publishing to administrator-verified organizations.
- Provide administrators with user, organization, event, and report management.
- Establish a modular and maintainable MERN application architecture.

## 4. User Roles

The platform supports three main user roles.

### 4.1 Volunteer

- Browse available volunteering events.
- Search and filter events.
- Register for events.
- Track registration approval status.
- Cancel registrations.
- View participation history.

### 4.2 Organization

- Manage organization profiles.
- Submit organization verification information.
- Create and edit volunteering events.
- Manage event capacity.
- Review volunteer registrations.
- Approve or reject applications.

### 4.3 Administrator

- Verify or reject organizations.
- Monitor volunteering events.
- Suspend or activate user accounts.
- Review platform reports.
- Oversee platform activities.

## 5. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | User interface development |
| JavaScript | Frontend programming |
| Vite | Development and build tool |
| Tailwind CSS | UI styling |
| React Router DOM | Client-side routing |
| Axios | API communication |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend API framework |
| JavaScript | Backend programming |
| Mongoose | MongoDB object modeling |
| MongoDB Atlas | Cloud database |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| cookie-parser | Cookie handling |
| dotenv | Environment variable management |

### Documentation

- Markdown
- Mermaid diagrams

## 6. System Architecture

VolunteerHub follows a three-layer architecture.

### 6.1 Client Layer

The client is a React Single Page Application (SPA) developed using Vite.

Responsibilities:

- Display application screens.
- Handle user interactions.
- Manage authentication state using AuthContext.
- Manage prototype data using DataContext.
- Display notifications using ToastContext.
- Communicate with backend APIs using Axios.

### 6.2 Server Layer

The server is developed using Node.js and Express.js.

It follows a modular request-processing structure:

Routes → Middleware → Controllers → Services → Models → Database

Responsibilities:

- Handle API requests.
- Authenticate users.
- Authorize role-based operations.
- Validate incoming data.
- Execute application logic.
- Interact with MongoDB.

### 6.3 Database Layer

MongoDB Atlas is used to store application information.

Mongoose schemas define the structure of the application's main data models.

### Architecture Diagram

```mermaid
flowchart TD
    A[Volunteer / Organization / Admin]
    B[React Frontend]
    C[Axios API Client]
    D[Express Backend]
    E[Routes]
    F[Middleware]
    G[Controllers]
    H[Services]
    I[Mongoose Models]
    J[(MongoDB Atlas)]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
```

## 7. Database Design

The application is designed around five main Mongoose schemas.

### 7.1 User

Stores user account information.

| Field | Description |
|---|---|
| _id | Unique user identifier |
| name | User's name |
| email | User's email address |
| password | Hashed password |
| role | Volunteer, Organization or Administrator |
| status | Account status |
| createdAt | Account creation date |

### 7.2 Organization

Stores organization profile and verification information.

| Field | Description |
|---|---|
| _id | Organization identifier |
| userId | Associated user |
| name | Organization name |
| description | Organization details |
| contactEmail | Organization email |
| verificationStatus | Pending, verified or rejected |

### 7.3 Event

Stores volunteering event information.

| Field | Description |
|---|---|
| _id | Event identifier |
| organizationId | Event organizer |
| title | Event title |
| description | Event details |
| category | Event category |
| location | Event location |
| date | Event date |
| capacity | Maximum volunteer capacity |
| status | Event status |

### 7.4 Registration

Stores volunteer event registrations.

| Field | Description |
|---|---|
| _id | Registration identifier |
| volunteerId | Registered volunteer |
| eventId | Selected event |
| status | Pending, approved or rejected |
| registeredAt | Registration date |

### 7.5 Report

Stores reports submitted for administrative review.

| Field | Description |
|---|---|
| _id | Report identifier |
| reportedBy | Reporting user |
| eventId | Related event, if applicable |
| reason | Report description |
| status | Report review status |
| createdAt | Report creation date |

### Database ER Diagram

```mermaid
erDiagram
    USER ||--o| ORGANIZATION : manages
    ORGANIZATION ||--o{ EVENT : creates
    USER ||--o{ REGISTRATION : submits
    EVENT ||--o{ REGISTRATION : receives
    USER ||--o{ REPORT : submits

    USER {
        ObjectId _id
        string name
        string email
        string password
        string role
        string status
    }

    ORGANIZATION {
        ObjectId _id
        ObjectId userId
        string name
        string verificationStatus
    }

    EVENT {
        ObjectId _id
        ObjectId organizationId
        string title
        string category
        string location
        number capacity
        string status
    }

    REGISTRATION {
        ObjectId _id
        ObjectId volunteerId
        ObjectId eventId
        string status
    }

    REPORT {
        ObjectId _id
        ObjectId reportedBy
        ObjectId eventId
        string reason
        string status
    }
```

## 8. API Design

The backend exposes REST API routes for the main application features.

The following table describes the planned API contracts.

### 8.1 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| POST | /api/auth/logout | Log out a user |
| GET | /api/auth/me | Get current user |

### 8.2 Organization APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/organizations | Create organization profile |
| GET | /api/organizations/me | Get organization profile |
| PUT | /api/organizations/me | Update organization profile |
| GET | /api/organizations | List organizations (admin) |
| PATCH | /api/organizations/:id/verify | Verify organization (admin) |

### 8.3 Event APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | List volunteering events |
| GET | /api/events/:id | Get event details |
| POST | /api/events | Create event |
| PUT | /api/events/:id | Update event |
| DELETE | /api/events/:id | Delete event |

### 8.4 Registration APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/registrations | Register for an event |
| GET | /api/registrations/me | Get volunteer registrations |
| PATCH | /api/registrations/:id/approve | Approve registration |
| PATCH | /api/registrations/:id/reject | Reject registration |
| DELETE | /api/registrations/:id | Cancel registration |

### 8.5 Administration APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/users | List users |
| PATCH | /api/admin/users/:id/status | Update account status |
| GET | /api/admin/reports | View reports |
| PATCH | /api/admin/reports/:id | Update report status |

**Note:** These routes represent the planned API contracts. They are not all implemented in the Task 1 starter repository.

## 9. Frontend Screens

The frontend is planned around the following screens.

| Screen | Purpose |
|---|---|
| Landing Page | Introduce VolunteerHub |
| Login | Authenticate users |
| Registration | Create user accounts |
| Volunteer Dashboard | Show volunteer activities |
| Explore Events | Browse and filter events |
| Event Details | Display event information |
| My Registrations | Track registration status |
| Organization Dashboard | Manage organization activities |
| Create Event | Publish volunteering events |
| Manage Registrations | Review volunteer applications |
| Admin Dashboard | Administrative overview |
| Organization Verification | Review organization requests |
| Reports Management | Review submitted reports |

## 10. Folder Structure

```text
SWYNEX-VolunteerHub/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── data/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   └── package.json
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database-design.md
│   ├── api-documentation.md
│   ├── frontend-design.md
│   ├── security-design.md
│   ├── implementation-roadmap.md
│   └── diagrams/
│
├── screenshots/
├── .gitignore
├── package.json
├── README.md
└── TASK-1-CHECKLIST.md
```

## 11. Installation and Environment Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### Install Dependencies

From the project root:

```bash
npm run install:all
```

Alternatively:

```bash
cd client
npm install

cd ../server
npm install
```

### Configure Environment Variables

Create the frontend environment file:

```bash
cp client/.env.example client/.env
```

Default frontend API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Create the backend environment file:

```bash
cp server/.env.example server/.env
```

Configure the following backend variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_random_secret
```

Never commit environment files containing secrets.

## 12. Running the Project

### Start Frontend

```bash
npm run dev:client
```

Frontend URL:

http://localhost:5173

### Start Backend

```bash
npm run dev:server
```

Backend URL:

http://localhost:5000

### Test API Health Check

```bash
curl http://localhost:5000/api/health
```

## 13. Current Implementation Status

<<<<<<< HEAD
This repository is the Task 1 architecture and starter implementation.

### Frontend

- Interactive React prototype completed.
- Structured mock data available in `client/src/data/mockData.js`.
- React Context used for prototype state management.
- Axios client configured in `client/src/services/api.js`.

### Backend

- Express application configured.
- Security middleware integrated.
- Mongoose schemas created.
- Request validators implemented.
- GET `/api/health` endpoint implemented.
- Feature endpoints currently return 501 Not Implemented until their planned implementation phases.

### Deployment

The application is currently configured for local development and is not deployed to production.

## 14. Security Design

The planned security approach includes:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization.
- Input validation.
- HTTP security headers using Helmet.
- CORS configuration.
- Environment-based secret management.
- Restricted event publishing for verified organizations.

## 15. Implementation Roadmap

| Phase | Planned Work |
|---|---|
| Phase 1 | Project architecture and starter repository |
| Phase 2 | Authentication and user management |
| Phase 3 | Organization management and verification |
| Phase 4 | Event management |
| Phase 5 | Volunteer registration management |
| Phase 6 | Administrator dashboard and reports |
| Phase 7 | Testing and rate limiting |
| Phase 8 | Cloud deployment |

## 16. Future Enhancements

- Complete backend feature implementation.
- Connect all application features to MongoDB Atlas.
- Add automated frontend and backend tests.
- Implement rate limiting.
- Deploy the application to cloud hosting.
- Improve monitoring and error reporting.

## 17. Contribution Guidelines

- Create a feature branch from `main`.
- Follow the existing modular folder structure.
- Use consistent JavaScript conventions.
- Keep documentation synchronized with code changes.
- Never commit `.env` files or secrets.

## 18. License

MIT License (placeholder).
=======
### Test Backend API Suite
```bash
npm run test:server
```

---

## Current Implementation Status (Task 1 & Task 2)

- **Frontend (Task 1)**: Interactive prototype complete using the Deep Navy + Coral + Warm Ivory design system, structured mock data (`client/src/data/mockData.js`), and React Context state.
- **Backend (Task 2)**:
  - **Implemented with MongoDB Persistence**: `GET /api/health`, Authentication (`/api/auth/register`, `/login`, `/logout`, `/me`), and complete **Event CRUD** (`/api/events`, `/api/events/:id`) with pagination, filtering, request validation, rate limiting, input sanitization, ownership checks, and verified-organization publishing rules.
  - **Starter Endpoints (`501 Not Implemented`)**: User profile, Organization management, Volunteer registration, and Admin endpoints remain starter contracts for upcoming phases.
- **Deployment**: Local development only (not yet deployed to production).
>>>>>>> b106207 (API working)

---

**Project:** VolunteerHub  
**Internship:** SWYNEX Technologies  
**Task:** Task 1 – Project Architecture & Starter Repository
