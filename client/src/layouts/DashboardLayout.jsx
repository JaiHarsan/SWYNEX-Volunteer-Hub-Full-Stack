import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarSearch,
  ClipboardList,
  History,
  User,
  Settings,
  PlusCircle,
  CalendarCog,
  Users,
  Building2,
  ShieldCheck,
  Flag,
  LogOut,
  Menu,
  X,
  ArrowLeft,
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';

const ROLE_NAV_ITEMS = {
  volunteer: [
    { label: 'Dashboard', to: '/volunteer/dashboard', icon: LayoutDashboard },
    { label: 'Explore Events', to: '/volunteer/events', icon: CalendarSearch },
    { label: 'My Registrations', to: '/volunteer/registrations', icon: ClipboardList },
    { label: 'Registration History', to: '/volunteer/history', icon: History },
    { label: 'My Profile', to: '/volunteer/profile', icon: User },
    { label: 'Settings', to: '/volunteer/settings', icon: Settings },
  ],
  organization: [
    { label: 'Dashboard', to: '/organization/dashboard', icon: LayoutDashboard },
    { label: 'Create Event', to: '/organization/events/create', icon: PlusCircle },
    { label: 'Manage Events', to: '/organization/events', icon: CalendarCog },
    { label: 'Event Registrations', to: '/organization/registrations', icon: ClipboardList },
    { label: 'Volunteer Management', to: '/organization/volunteers', icon: Users },
    { label: 'Organization Profile', to: '/organization/profile', icon: Building2 },
    { label: 'Settings', to: '/organization/settings', icon: Settings },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Org Verification', to: '/admin/verifications', icon: ShieldCheck },
    { label: 'User Management', to: '/admin/users', icon: Users },
    { label: 'Event Management', to: '/admin/events', icon: CalendarCog },
    { label: 'Report Management', to: '/admin/reports', icon: Flag },
    { label: 'Settings', to: '/admin/settings', icon: Settings },
  ],
};

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = ROLE_NAV_ITEMS[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-ivory">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-dark/55 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Deep Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-navy text-white flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Logo to="/" variant="light" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden rounded-lg p-1.5 text-blue-200 hover:bg-navy-light hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3.5 border-b border-white/10 bg-navy-dark/35">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-coral">
            {user?.role} Portal
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white truncate">{user?.name}</p>
          <p className="text-xs text-blue-200/75 truncate">{user?.email}</p>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-coral text-white shadow-sm'
                      : 'text-blue-100 hover:bg-navy-light hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive ? 'text-white' : 'text-blue-200/75 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition-colors hover:bg-navy-light hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-blue-200/75" aria-hidden="true" />
            Public Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-coral-soft transition-colors hover:bg-danger/20 hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-warmborder bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden rounded-lg border border-warmborder p-2 text-navy hover:bg-cream"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                user?.isDemo
                  ? 'bg-amberbrand-soft border-amberbrand/40 text-warning'
                  : 'bg-success-bg border-success/25 text-success'
              }`}
            >
              {user?.isDemo ? 'Prototype Mode · Interactive Mock Data' : 'Connected to Live API'}
            </span>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-xs text-ink-secondary">Signed in as </span>
            <span className="text-xs font-semibold text-navy capitalize">{user?.role}</span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
