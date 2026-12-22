# SWYNEX VolunteerHub – Complete Deployed Application

<p align="center">
  <img src="https://img.shields.io/badge/Internship-SWYNEX%20Technologies-blue?style=for-the-badge" alt="SWYNEX Internship" />
  <img src="https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/Status-Deployed-success?style=for-the-badge" alt="Deployed" />
</p>

## 🌐 Live Application

**Live Website:** [https://swynex-volunteerhub.vercel.app/](https://swynex-volunteerhub.vercel.app/)

**GitHub Repository:** [https://github.com/JaiHarsan/SWYNEX-Volunteer-Hub-Full-Stack](https://github.com/JaiHarsan/SWYNEX-Volunteer-Hub-Full-Stack)

**Backend API:** [https://swynex-volunteer-hub-full-stack.onrender.com](https://swynex-volunteer-hub-full-stack.onrender.com)

---

## 📌 Project Overview

**SWYNEX VolunteerHub** is a full-stack volunteer management platform developed as part of the SWYNEX Technologies Full Stack Developer Internship.

The application provides a platform where volunteers can discover events, register for opportunities, and manage their registrations. Organizations can create and manage events and coordinate volunteer participation.

The project focuses on developing a practical full-stack application with frontend and backend integration, authentication, database management, REST APIs, and cloud deployment.

The application is built using the MERN stack and deployed using Vercel and Render.

## 🎯 Project Objectives

- Develop a complete full-stack web application.
- Build a responsive and user-friendly interface.
- Implement secure user authentication.
- Integrate frontend components with backend REST APIs.
- Store and manage application data using MongoDB.
- Implement event creation and registration workflows.
- Deploy the application for public access.
- Document the project and its setup process.

## ✨ Key Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based session handling.
- Protected routes for authenticated users.
- Logout functionality.

### 2. Volunteer Features
- Explore available volunteer events.
- View event information and details.
- Register for events.
- View personal registrations.
- Access volunteer dashboard.
- Track registration information.

### 3. Organization Features
- Organization dashboard.
- Create and manage events.
- Edit existing event information.
- View volunteer registrations.
- Manage event-related information.

### 4. Admin Features
- Dedicated admin dashboard.
- Event management interface.
- Administrative event operations.

### 5. Full-Stack Integration
- React frontend connected to Express backend.
- REST API communication.
- MongoDB database integration.
- Authentication state management.
- API error handling and loading states.

### 6. Deployment
- Frontend deployed using Vercel.
- Backend deployed using Render.
- MongoDB Atlas used for cloud database hosting.
- Production API integration.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Axios | API communication |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Git & GitHub | Version control |

## 🏗️ Application Architecture

The application follows a client-server architecture.

```text
                  USER
                    |
                    v
          React + Vite Frontend
             (Vercel Hosting)
                    |
                    | HTTP / REST API
                    |
                    v
           Express.js Backend
             (Render Hosting)
                    |
          ---------------------
          |         |         |
          v         v         v
       Routes   Middleware  Controllers
                    |
                    v
              Services
                    |
                    v
              Mongoose
                    |
                    v
             MongoDB Atlas
```

### Project Folder Structure

```text
SWYNEX-Volunteer-Hub-Full-Stack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── organization/
│   │   │   ├── public/
│   │   │   └── volunteer/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vercel.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── tests/
│   └── package.json
│
├── README.md
└── .gitignore
```

*The structure above describes the main application areas; individual files may vary as the project evolves.*

## ⚙️ Installation and Setup

Follow these steps to run the application locally.

### Prerequisites

Install the following tools:

- Node.js (LTS version recommended)
- npm
- Git
- MongoDB Atlas account or a MongoDB instance
- Code editor such as Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/JaiHarsan/SWYNEX-Volunteer-Hub-Full-Stack.git
```

Navigate to the project directory:

```bash
cd SWYNEX-Volunteer-Hub-Full-Stack
```

### Step 2: Backend Setup

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Configure the environment variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the example values with your actual configuration.

Do not commit your `.env` file or expose database credentials and authentication secrets.

Start the backend server:

```bash
npm run dev
```

The backend should connect to MongoDB and start on port 5000.

### Step 3: Frontend Setup

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173/
```

### Step 4: Production Build

To generate the frontend production build:

```bash
cd client
npm run build
```

To run the backend tests:

```bash
cd server
npm test
```

## 🌍 Deployment Details

The application is deployed using separate frontend and backend hosting services.

| Component | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Frontend Deployment

**Platform:** Vercel

**Live URL:** [https://swynex-volunteerhub.vercel.app/](https://swynex-volunteerhub.vercel.app/)

Frontend environment variable:

```env
VITE_API_BASE_URL=https://swynex-volunteer-hub-full-stack.onrender.com/api
```

### Backend Deployment

**Platform:** Render

**Backend URL:** [https://swynex-volunteer-hub-full-stack.onrender.com](https://swynex-volunteer-hub-full-stack.onrender.com)

Production environment variables should be configured securely in the Render dashboard.

### Database Deployment

**Platform:** MongoDB Atlas

MongoDB Atlas provides cloud database storage for application information, including users, events, and registrations.

## 🔐 Security and Authentication

Security-related implementation includes:

- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only authentication cookies.
- Secure cookie settings in production.
- CORS configuration for frontend-backend communication.
- Protected backend routes.
- Authentication middleware.
- Environment variables for sensitive configuration.

## 🧪 Testing and Validation

The project includes backend tests covering authentication sessions, validation, event persistence, and registration workflows.

Validation performed during development includes:

- Frontend production build.
- Backend test execution.
- User registration and login.
- Authentication session handling.
- Event-related operations.
- Volunteer registration workflows.
- Frontend and backend integration.

## 📸 Application Screenshots

Screenshots of the deployed application should be added to the repository to demonstrate its interface and functionality.

Create this folder:

```text
docs/screenshots/
```

Add your actual application screenshots using these suggested filenames:

| Screenshot | Suggested filename |
|---|---|
| Landing page | `landing-page.png` |
| Login page | `login-page.png` |
| Registration page | `register-page.png` |
| Volunteer dashboard | `volunteer-dashboard.png` |
| Explore events | `explore-events.png` |
| Event details | `event-details.png` |
| Organization dashboard | `organization-dashboard.png` |

Display them in this section using Markdown:

### Landing Page

![Landing Page](docs/screenshots/landing-page.png)

### Login Page

![Login Page](docs/screenshots/login-page.png)

### Explore Events

![Explore Events](docs/screenshots/explore-events.png)

### Volunteer Dashboard

![Volunteer Dashboard](docs/screenshots/volunteer-dashboard.png)

### Organization Dashboard

![Organization Dashboard](docs/screenshots/organization-dashboard.png)

*Replace these image references with screenshots you have actually captured and committed to the repository.*

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- React component development.
- REST API creation and integration.
- Backend architecture using Node.js and Express.
- MongoDB database integration.
- User authentication and session management.
- Debugging frontend and backend issues.
- Deployment using Vercel and Render.
- Git and GitHub version control.
- Writing project documentation.

## 🚀 Future Enhancements

Possible future improvements include:

- Email notifications for event registrations.
- Advanced event search and filtering.
- Volunteer profile management.
- Event analytics and reporting.
- Improved administrative controls.
- Automated deployment and testing workflows.

## 👨‍💻 Developer

**Jai Harsan S**

B.Tech – Computer Science and Business Systems

Sri Eshwar College of Engineering

### Connect With Me

- **GitHub:** [JaiHarsan](https://github.com/JaiHarsan)
- **LinkedIn:** [Jai Harsan S](https://www.linkedin.com/in/jai-harsan-s/)

## 🏢 Internship Information

**Organization:** SWYNEX Technologies

**Internship Role:** Full Stack Developer Intern

**Project:** SWYNEX VolunteerHub

**Task:** Task 4 – Complete Deployed Application

## 📄 License

This project was developed as part of an internship learning experience with SWYNEX Technologies.

---

<p align="center">
  <b>SWYNEX VolunteerHub – Connecting Volunteers with Opportunities.</b>
</p>

<p align="center">
  Built with dedication by Jai Harsan S 🚀
</p>
