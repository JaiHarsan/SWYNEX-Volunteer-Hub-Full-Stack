# Frontend Design — VolunteerHub

## 1. Technology Stack

- **React 18** + **Vite** (JavaScript)
- **Tailwind CSS** (Brand green `#16a34a` / `brand-600`, light neutral surfaces `slate-50` / `white`)
- **React Router DOM v6**
- **Lucide React** icons
- **Axios** (`client/src/services/api.js`)

## 2. Page & Route Structure

### Public Routes (`PublicLayout`)
- `/` — `LandingPage` (Hero, Demo Snapshot, Featured Events, How It Works, Benefits)
- `/events` — `ExploreEventsPage` (Search, Category filter, Location filter)
- `/events/:id` — `EventDetailsPage` (Full details, capacity bar, registration action)
- `/login` — `LoginPage` (Validation, password visibility toggle, quick demo role buttons)
- `/register` — `RegisterPage` (Volunteer or Organization with conditional org fields)
- `/about` — `AboutPage`
- `/contact` — `ContactPage`

### Volunteer Portal (`DashboardLayout` + `ProtectedRoute(['volunteer'])`)
- `/volunteer/dashboard` — `VolunteerDashboardPage`
- `/volunteer/events` & `/volunteer/events/:id` — Reuses `ExploreEventsPage` & `EventDetailsPage`
- `/volunteer/registrations` — `MyRegistrationsPage`
- `/volunteer/registrations/:id` — `RegistrationDetailsPage`
- `/volunteer/history` — `RegistrationHistoryPage`
- `/volunteer/profile` — `VolunteerProfilePage`
- `/volunteer/settings` — `SettingsPanel`

### Organization Portal (`DashboardLayout` + `ProtectedRoute(['organization'])`)
- `/organization/dashboard` — `OrganizationDashboardPage`
- `/organization/events` — `ManageEventsPage`
- `/organization/events/create` & `/organization/events/:id/edit` — `CreateEditEventPage`
- `/organization/registrations` — `EventRegistrationsPage`
- `/organization/volunteers` — `VolunteerManagementPage`
- `/organization/profile` — `OrganizationProfilePage`
- `/organization/settings` — `SettingsPanel`

### Administrator Portal (`DashboardLayout` + `ProtectedRoute(['admin'])`)
- `/admin/dashboard` — `AdminDashboardPage`
- `/admin/verifications` — `OrganizationVerificationPage`
- `/admin/users` — `UserManagementPage`
- `/admin/events` — `AdminEventManagementPage`
- `/admin/reports` — `ReportManagementPage`
- `/admin/settings` — `SettingsPanel`

## 3. State Management & Mock Data Strategy

- **`AuthContext`**: Holds current demonstration user and persists to `localStorage` under `volunteerhub_demo_user`. No real passwords are stored.
- **`DataContext`**: Holds mutable prototype state initialized from `client/src/data/mockData.js` so registrations, cancellations, event creation/editing, organization verification, and user suspension work interactively.
- **`ToastContext`**: Displays non-blocking status notifications.

## 4. Responsive & Accessibility Practices

- Collapsible mobile drawer in `Navbar` and `DashboardLayout`.
- Horizontal scroll wrappers (`overflow-x-auto`) on data tables for small screens.
- Explicit `<label htmlFor="...">` bindings, `aria-label` on icon buttons, `ConfirmModal` before destructive actions, and visible focus outlines.
