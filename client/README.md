# VolunteerHub Frontend Prototype

React + Vite + Tailwind CSS frontend for **VolunteerHub** (SWYNEX Technologies Internship – Task 1).

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: create `.env` from `.env.example` to configure `VITE_API_BASE_URL`.
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview production build:
   ```bash
   npm run preview
   ```

## Prototype Mode Notice

In Task 1, the frontend runs in **Interactive Prototype Mode** using structured mock data (`src/data/mockData.js`) and React Context state (`src/context/`). No real passwords or production secrets are stored in frontend files. An Axios API client (`src/services/api.js`) is prepared for future backend integration.
