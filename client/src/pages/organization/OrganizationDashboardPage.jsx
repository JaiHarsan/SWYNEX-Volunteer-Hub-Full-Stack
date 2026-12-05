import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

const OrganizationDashboardPage = () => {
  const { user } = useAuth();
  const { organizations, events, registrations } = useData();

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];

  const myEvents = events.filter((e) => e.organizationId === myOrg?.id);
  const myEventIds = new Set(myEvents.map((e) => e.id));
  const myRegistrations = registrations.filter((r) => myEventIds.has(r.eventId));

  const activeEvents = myEvents.filter((e) => e.status === 'published');
  const pendingApps = myRegistrations.filter((r) => r.status === 'pending');
  const isVerified = myOrg?.verificationStatus === 'verified';

  return (
    <div className="space-y-6">
      {/* Verification Status Banner */}
      <div
        className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isVerified
            ? 'border-success/25 bg-success-bg text-success'
            : 'border-amberbrand/40 bg-amberbrand-soft text-warning'
        }`}
      >
        <div className="flex items-start gap-3">
          {isVerified ? (
            <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <p className="text-sm font-semibold">
              Organization Verification Status:{' '}
              <span className="capitalize">{myOrg?.verificationStatus}</span>
            </p>
            <p className="text-xs mt-0.5 text-ink-secondary">
              {isVerified
                ? 'Your organization is verified and can publish volunteering events.'
                : 'Only verified organizations may publish events. New events will be saved as drafts until an administrator approves your organization.'}
            </p>
          </div>
        </div>
        <StatusBadge status={myOrg?.verificationStatus} />
      </div>

      {/* Welcome Header */}
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">
            {myOrg?.organizationName || 'Organization Portal'}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Create volunteering events, manage capacity, and review volunteer applications.
          </p>
        </div>
        <Link to="/organization/events/create" className="btn-primary">
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Create Event
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Events"
          value={myEvents.length}
          subtitle="All created events"
          icon={Calendar}
          accent="sky"
        />
        <StatCard
          title="Active Events"
          value={activeEvents.length}
          subtitle="Currently published"
          icon={CheckCircle2}
        />
        <StatCard
          title="Total Registrations"
          value={myRegistrations.length}
          subtitle="Across your events"
          icon={ClipboardList}
          accent="sky"
        />
        <StatCard
          title="Pending Applications"
          value={pendingApps.length}
          subtitle="Needs review"
          icon={Clock}
          accent="amber"
        />
      </div>

      {/* Recent Volunteer Activity */}
      <div className="card-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-navy">Recent Volunteer Activity</h2>
          <Link
            to="/organization/registrations"
            className="text-xs font-semibold text-coral hover:text-coral-hover"
          >
            Review applications
          </Link>
        </div>

        {myRegistrations.length === 0 ? (
          <p className="mt-4 text-sm text-ink-secondary">No volunteer registrations yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-warmborder">
            {myRegistrations.slice(0, 5).map((reg) => {
              const evt = myEvents.find((e) => e.id === reg.eventId);
              return (
                <div key={reg.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy truncate">
                      {reg.volunteerName}
                    </p>
                    <p className="text-xs text-ink-secondary truncate">
                      Applied for {evt?.title} · {formatDate(reg.registeredAt)}
                    </p>
                  </div>
                  <StatusBadge status={reg.status} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationDashboardPage;
