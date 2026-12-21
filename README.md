# 🌍 VolunteerHub – Community Volunteer Coordination Platform

<p align="center">
  <strong>Connecting Volunteers, Organizations, and Communities</strong>
</p>

<p align="center">
  A MERN Stack Full-Stack Web Application developed as part of the SWYNEX Technologies Internship.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Internship-SWYNEX%20Technologies-FF6B6B?style=for-the-badge" alt="SWYNEX Internship"/>
  <img src="https://img.shields.io/badge/Stack-MERN-3C873A?style=for-the-badge" alt="MERN Stack"/>
  <img src="https://img.shields.io/badge/Status-Development-1E90FF?style=for-the-badge" alt="Development Status"/>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License"/>
</p>

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [Key Features](#-key-features)
5. [Technology Stack](#-technology-stack)
6. [Application Architecture](#-application-architecture)
7. [Project Structure](#-project-structure)
8. [User Roles](#-user-roles)
9. [Application Workflow](#-application-workflow)
10. [Installation and Setup](#-installation-and-setup)
11. [Environment Configuration](#-environment-configuration)
12. [Running the Application](#-running-the-application)
13. [API Documentation](#-api-documentation)
14. [Authentication and Security](#-authentication-and-security)
15. [Database](#-database)
16. [Testing](#-testing)
17. [Screenshots](#-screenshots)
18. [Internship Task Progress](#-internship-task-progress)
19. [Future Enhancements](#-future-enhancements)
20. [Learning Outcomes](#-learning-outcomes)
21. [Contributing](#-contributing)
22. [License](#-license)
23. [Acknowledgements](#-acknowledgements)
24. [Contact](#-contact)

---

## 🌟 Project Overview

**VolunteerHub** is a full-stack community volunteer coordination platform designed to connect volunteers with organizations and simplify the management of volunteering opportunities.

The platform provides a centralized environment where organizations can create and manage volunteering events, while volunteers can discover available opportunities and explore event information.

VolunteerHub aims to make community participation more accessible by bringing volunteering opportunities and event management functionality together in one platform.

The application is developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** as part of the SWYNEX Technologies Full Stack Development Internship.

### 🎯 Project Vision

To create a user-friendly digital platform that encourages community participation, simplifies volunteer coordination, and helps organizations manage volunteering activities efficiently.

---

## ❗ Problem Statement

Many community organizations manage volunteering activities through separate communication channels, spreadsheets, and manual registration processes.

This can lead to:

- Difficulty discovering volunteering opportunities.
- Inefficient event management.
- Lack of centralized event information.
- Complicated volunteer coordination.
- Difficulty maintaining organized event records.

VolunteerHub addresses these challenges by providing a centralized platform for volunteer opportunity discovery and event management.

---

## 🎯 Project Objectives

- Develop a responsive and user-friendly web application.
- Provide secure user registration and login.
- Connect the frontend with a MongoDB-backed REST API.
- Enable event creation, updating, viewing, and deletion.
- Provide role-based access and protected application routes.
- Simplify volunteer opportunity discovery.
- Implement proper loading, success, and error states.
- Follow modular full-stack development practices.

---

## ✨ Key Features

### 🔐 1. User Authentication

- User registration.
- User login and logout.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Secure HTTP-only cookie-based session persistence.
- Protected frontend routes.
- Current authenticated user retrieval.

### 📅 2. Event Management

- Create volunteering events.
- View available events.
- View individual event details.
- Update existing events.
- Delete events.
- Event ownership verification.
- Restricted publishing for verified organizations.

### 🔎 3. Event Discovery

- Explore volunteering opportunities.
- View event information.
- Navigate from event listings to individual event pages.
- Connect event discovery pages to backend APIs.

### 🏢 4. Organization Dashboard

- Organization dashboard interface.
- Manage volunteering events.
- Create and edit event information.
- View organization-related event records.

### 🛡️ 5. Administrative Event Management

- Administrative event management interface.
- View event records.
- Manage event records through authorized backend operations.

### ⚡ 6. Frontend and Backend Integration

- Axios-based API communication.
- Centralized API service configuration.
- Backend-connected authentication.
- Backend-connected event operations.
- Loading states.
- Error handling and user feedback.
- Persistent authentication using HTTP-only cookies.

### 🔒 7. Security

- bcryptjs password hashing.
- JWT authentication.
- Role-based authorization.
- Input validation and sanitization.
- Helmet security headers.
- CORS configuration.
- API rate limiting.
- Environment-based secret management.
- Event ownership verification.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS / Tailwind CSS as configured in the client |
| API Communication | Axios |
| State Management | React Context API |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| Security Middleware | Helmet, CORS, Express Rate Limit |
| Testing | Jest / configured backend test tools |
| Version Control | Git and GitHub |
| Development Tools | VS Code, Postman, MongoDB Atlas |

---

## 🏗️ Application Architecture

VolunteerHub follows a client-server architecture.

The React frontend communicates with the Express backend through REST API endpoints. The backend processes requests, performs authentication and authorization checks, interacts with MongoDB, and returns JSON responses.

### Architecture Diagram

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               v
        AXIOS API CLIENT
               |
         HTTP Requests
               |
               v
       EXPRESS.JS SERVER
               |
       +-------+--------+
       |       |        |
       v       v        v
   Routes  Middleware  Controllers
       |       |        |
       +-------+--------+
               |
               v
          MONGOOSE
               |
               v
         MONGODB ATLAS
```

### Architecture Components

**Frontend**
- Displays the user interface.
- Manages application state.
- Handles user interactions.
- Sends API requests.
- Displays loading and error feedback.

**Backend**
- Handles incoming HTTP requests.
- Validates request data.
- Performs authentication and authorization.
- Executes business logic.
- Communicates with MongoDB.

**Database**
- Stores user information.
- Stores volunteering event information.
- Maintains application records.

---

## 📂 Project Structure

```text
SWYNEX-Volunteer-Hub-Full-Stack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   │   └── mockData.js
│   │   ├── pages/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   └── server.js
│   └── package.json
│
├── docs/
│
├── screenshots/
│
├── .gitignore
├── LICENSE
├── package.json
├── README.md
└── TASK-1-CHECKLIST.md
```

*Note: This is the logical project structure. Some directories may contain additional files or differ according to the latest implementation.*

---

## 👥 User Roles

VolunteerHub is designed around different application roles.

| Role | Responsibilities |
|---|---|
| Volunteer | Discover volunteering opportunities and view event details. |
| Organization | Manage volunteering opportunities and publish eligible events. |
| Administrator | Manage and oversee event-related activities. |

Role-based authorization restricts protected operations according to the authenticated user's permissions.

Some advanced organization and volunteer management operations are planned for subsequent development phases.

---

## 🔄 Application Workflow

1. A user opens the VolunteerHub application.
2. The user registers or logs into the platform.
3. The frontend communicates with the backend authentication API.
4. The backend validates credentials and establishes an authenticated session.
5. The user explores available volunteering events.
6. Event information is retrieved from MongoDB through the backend.
7. Authorized organization users can create and manage events.
8. Authorized administrators can manage event records.

---

## 💻 Installation and Setup

Follow these instructions to run VolunteerHub locally.

### Prerequisites

Install the following software:

- Node.js (LTS version recommended).
- npm (included with Node.js).
- Git.
- MongoDB Atlas account.
- Visual Studio Code or another code editor.

Verify the installation:

```bash
node --version
npm --version
git --version
```

### Step 1: Clone the Repository

```bash
git clone https://github.com/JaiHarsan/SWYNEX-Volunteer-Hub-Full-Stack.git
```

Navigate into the project:

```bash
cd SWYNEX-Volunteer-Hub-Full-Stack
```

### Step 2: Install Dependencies

Install the root-level dependencies if needed and install both application packages:

```bash
npm run install:all
```

Alternatively:

```bash
cd client
npm install

cd ../server
npm install

cd ..
```

### Step 3: Configure MongoDB Atlas

1. Visit https://www.mongodb.com/atlas.
2. Sign in or create an account.
3. Create a MongoDB cluster.
4. Configure a database user.
5. Configure network access for your development environment.
6. Copy the MongoDB connection string.
7. Add the connection string to your backend environment configuration.

### Step 4: Configure Environment Variables

Create the backend environment file:

```text
server/.env
```

Add the environment variables required by the server configuration. For example:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Important:** The variable names must match those read by the actual backend configuration. Replace example values with your own credentials. Never upload real secrets to GitHub.

Create the frontend environment file:

```text
client/.env
```

Add:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Restart the frontend development server whenever frontend environment variables change.

---

## 🚀 Running the Application

VolunteerHub contains separate frontend and backend development servers.

### Start the Backend

Open a terminal in the project root:

```bash
npm run dev:server
```

The backend should connect to MongoDB Atlas and start on the configured port.

Default local API address:

```text
http://localhost:5000
```

### Start the Frontend

Open another terminal in the project root:

```bash
npm run dev:client
```

Vite will display the frontend development URL, normally:

```text
http://localhost:5173
```

Open that URL in your browser.

### Available Root Commands

| Command | Description |
|---|---|
| `npm run install:all` | Install frontend and backend dependencies |
| `npm run dev:client` | Start the frontend development server |
| `npm run dev:server` | Start the backend development server |
| `npm run start:server` | Start the backend in production mode |
| `npm run build:client` | Build the frontend for production |
| `npm run test:server` | Run backend tests |

---

## 🔗 API Documentation

The backend exposes REST API endpoints under:

```text
/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | Log out the current user |
| GET | `/api/auth/me` | Retrieve the authenticated user |

### Event Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Retrieve available events |
| GET | `/api/events/:id` | Retrieve a particular event |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

### Event Registration APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/registrations` | Register authenticated volunteer for an event |
| GET | `/api/registrations/my` | Retrieve logged-in volunteer's registrations |
| GET | `/api/registrations/organization` | Retrieve registrations for organization's events |
| GET | `/api/registrations/:id` | Retrieve an individual registration (authorized owner/org/admin) |
| DELETE | `/api/registrations/:id` | Cancel volunteer registration and free event capacity |
| PATCH | `/api/registrations/:id/status` | Approve or reject a registration (organization owner) |

### API Request Examples

**Retrieve Events**

```http
GET /api/events
```

**Retrieve a Particular Event**

```http
GET /api/events/:id
```

**Create an Event**

```http
POST /api/events
Content-Type: application/json
```

Example request body (illustrative):

```json
{
  "title": "Community Clean-up Drive",
  "description": "Join our community clean-up initiative.",
  "location": "Coimbatore",
  "date": "2027-01-15"
}
```

The actual request fields must follow the backend event model and validation rules.

**Update an Event**

```http
PUT /api/events/:id
```

**Delete an Event**

```http
DELETE /api/events/:id
```

Protected requests use the application's authenticated HTTP-only cookie session.

*Note: The API paths above describe the implemented authentication and event integration. Check the corresponding route files for exact request schemas and any additional endpoint requirements.*

---

## 🔐 Authentication and Security

VolunteerHub implements multiple security measures to protect user information and backend operations.

### Password Hashing

Passwords are hashed using bcryptjs before being stored in the database.

### JWT Authentication

JSON Web Tokens are used to authenticate users and authorize protected API operations.

### HTTP-Only Cookies

Authentication sessions use HTTP-only cookies to reduce direct JavaScript access to authentication tokens.

### Role-Based Authorization

Backend middleware checks user permissions before allowing restricted operations.

### Input Validation

Incoming data is validated and sanitized before processing.

### Security Middleware

- Helmet for HTTP security headers.
- CORS for cross-origin request configuration.
- Express rate limiting to reduce excessive requests.
- Event ownership verification.
- Verified-organization publishing restrictions.

---

## 🗄️ Database

VolunteerHub uses **MongoDB Atlas** as its cloud-hosted database and Mongoose as its Object Data Modeling library.

MongoDB provides flexible document-based storage for application data.

### Database Responsibilities

- User account information.
- Hashed authentication credentials.
- User roles and authorization information.
- Volunteering event records.
- Event ownership information.

The database connection is configured through backend environment variables.

---

## 🧪 Testing

Backend automated tests are included in the project.

Run the backend test suite:

```bash
npm run test:server
```

Build the frontend:

```bash
npm run build:client
```

### Testing Areas

- Backend authentication functionality.
- API request validation.
- Event CRUD operations.
- Authorization and access restrictions.
- Backend error handling.
- Frontend production build.

---

## 📸 Screenshots

Application screenshots are maintained in the `screenshots/` directory.

Add your actual screenshots to the following sections as they become available.

### 1. Landing Page

<!-- Add the landing page screenshot here -->

### 2. Login Page

<!-- Add the login page screenshot here -->

### 3. Registration Page

<!-- Add the registration page screenshot here -->

### 4. Explore Events Page

<!-- Add the events page screenshot here -->

### 5. Event Details Page

<!-- Add the event details screenshot here -->

### 6. Organization Dashboard

<!-- Add the organization dashboard screenshot here -->

### 7. Admin Event Management

<!-- Add the admin dashboard screenshot here -->

Example screenshot Markdown:

```markdown
![Landing Page](screenshots/landing-page.png)
```

---

## 📈 Internship Task Progress

This project was developed through the SWYNEX Technologies Full Stack Development Internship.

| Task | Description | Status |
|---|---|---|
| Task 1 | Project Architecture, UI Prototype and Documentation | Completed |
| Task 2 | Backend Development and MongoDB Integration | Completed |
| Task 3 | Frontend and Backend Integration | Completed |
| Future Phases | Additional management features and deployment | Planned |

### Task 1 – Project Architecture and UI Prototype

- Established the project structure.
- Designed the application architecture.
- Developed the interactive React prototype.
- Created the Deep Navy, Coral, and Warm Ivory design system.
- Prepared project documentation.

### Task 2 – Backend Development

- Configured the Express.js backend.
- Integrated MongoDB Atlas.
- Implemented user authentication APIs.
- Implemented event CRUD APIs.
- Added authentication and authorization middleware.
- Added validation and security middleware.
- Added automated backend tests.

### Task 3 – Frontend Integration

- Connected registration and login pages to backend APIs.
- Integrated authentication session persistence.
- Implemented protected routes.
- Connected event discovery to the backend.
- Integrated individual event details.
- Connected organization event management pages.
- Integrated administrative event management.
- Added frontend loading and error handling.
- Implemented complete volunteer event registration, cancellation, history, and capacity tracking (`EventDetailsPage`, `VolunteerDashboardPage`, `MyRegistrationsPage`, `RegistrationHistoryPage`, `RegistrationDetailsPage`, `EventRegistrationsPage`, `VolunteerManagementPage`, `OrganizationDashboardPage`).

### Remaining Development

The following advanced features are not yet fully implemented (`501 Not Implemented`):

- User profile editing and management.
- Organization verification and profile editing.
- Full administrator user management.
- Administrative reporting and analytics.
- Complete production deployment.

---

## 🔮 Future Enhancements

Potential future improvements include:

- Volunteer event registration.
- Volunteer application tracking.
- Organization registration and verification.
- User profile management.
- Admin dashboard and analytics.
- Email notifications.
- Event participation history.
- Volunteer activity reports.
- Improved search and filtering.
- Cloud deployment.
- Expanded automated testing.

---

## 📚 Learning Outcomes

Developing VolunteerHub provides practical experience in:

- Full-stack web application development.
- React component-based architecture.
- REST API development using Express.js.
- MongoDB database integration.
- JWT authentication and authorization.
- Secure password handling.
- Frontend and backend integration.
- API testing and debugging.
- Git and GitHub version control.
- Application documentation.
- Error handling and validation.
- Real-world project development workflows.

---

## 🤝 Contributing

Contributions and suggestions are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Commit your changes.

```bash
git add .
git commit -m "Add: your feature description"
```

5. Push your branch.

```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request.

Please maintain the existing project structure and follow consistent coding practices.

---

## 📄 License

This project includes an MIT License.

See the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- **SWYNEX Technologies** – Internship opportunity and project-based learning experience.
- **MongoDB** – Database platform.
- **React.js** – Frontend library.
- **Node.js and Express.js** – Backend development technologies.
- **GitHub** – Version control and project collaboration.

---

## 👨‍💻 Contact

**Developer:** Jai Harsan S

**GitHub:** [JaiHarsan](https://github.com/JaiHarsan)

**LinkedIn:** [Jai Harsan](https://www.linkedin.com/in/jai-harsan-s/)

**Project Repository:** [SWYNEX VolunteerHub – Full Stack](https://github.com/JaiHarsan/SWYNEX-Volunteer-Hub-Full-Stack)

---

<p align="center">
  <strong>VolunteerHub – Connecting People. Empowering Communities. Creating Impact.</strong>
</p>

<p align="center">
  Developed as part of the SWYNEX Technologies Full Stack Development Internship.
</p>
