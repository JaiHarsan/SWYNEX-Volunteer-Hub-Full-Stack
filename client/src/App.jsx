import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import SettingsPanel from './components/dashboard/SettingsPanel';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import ExploreEventsPage from './pages/public/ExploreEventsPage';
import EventDetailsPage from './pages/public/EventDetailsPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Volunteer Pages
import VolunteerDashboardPage from './pages/volunteer/VolunteerDashboardPage';
import VolunteerProfilePage from './pages/volunteer/VolunteerProfilePage';
import MyRegistrationsPage from './pages/volunteer/MyRegistrationsPage';
import RegistrationHistoryPage from './pages/volunteer/RegistrationHistoryPage';
import RegistrationDetailsPage from './pages/volunteer/RegistrationDetailsPage';

// Organization Pages
import OrganizationDashboardPage from './pages/organization/OrganizationDashboardPage';
import OrganizationProfilePage from './pages/organization/OrganizationProfilePage';
import CreateEditEventPage from './pages/organization/CreateEditEventPage';
import ManageEventsPage from './pages/organization/ManageEventsPage';
import EventRegistrationsPage from './pages/organization/EventRegistrationsPage';
import VolunteerManagementPage from './pages/organization/VolunteerManagementPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import OrganizationVerificationPage from './pages/admin/OrganizationVerificationPage';
import AdminEventManagementPage from './pages/admin/AdminEventManagementPage';
import ReportManagementPage from './pages/admin/ReportManagementPage';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/events" element={<ExploreEventsPage basePath="/events" />} />
                <Route path="/events/:id" element={<EventDetailsPage backPath="/events" />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              {/* Volunteer Routes */}
              <Route
                path="/volunteer"
                element={
                  <ProtectedRoute allowedRoles={['volunteer']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<VolunteerDashboardPage />} />
                <Route path="profile" element={<VolunteerProfilePage />} />
                <Route path="events" element={<ExploreEventsPage basePath="/volunteer/events" />} />
                <Route
                  path="events/:id"
                  element={<EventDetailsPage backPath="/volunteer/events" />}
                />
                <Route path="registrations" element={<MyRegistrationsPage />} />
                <Route path="registrations/:id" element={<RegistrationDetailsPage />} />
                <Route path="history" element={<RegistrationHistoryPage />} />
                <Route path="settings" element={<SettingsPanel portalLabel="Volunteer" />} />
              </Route>

              {/* Organization Routes */}
              <Route
                path="/organization"
                element={
                  <ProtectedRoute allowedRoles={['organization']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<OrganizationDashboardPage />} />
                <Route path="profile" element={<OrganizationProfilePage />} />
                <Route path="events" element={<ManageEventsPage />} />
                <Route path="events/create" element={<CreateEditEventPage mode="create" />} />
                <Route path="events/:id/edit" element={<CreateEditEventPage mode="edit" />} />
                <Route path="registrations" element={<EventRegistrationsPage />} />
                <Route path="volunteers" element={<VolunteerManagementPage />} />
                <Route path="settings" element={<SettingsPanel portalLabel="Organization" />} />
              </Route>

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="users" element={<UserManagementPage />} />
                <Route path="verifications" element={<OrganizationVerificationPage />} />
                <Route path="events" element={<AdminEventManagementPage />} />
                <Route path="reports" element={<ReportManagementPage />} />
                <Route path="settings" element={<SettingsPanel portalLabel="Administrator" />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
