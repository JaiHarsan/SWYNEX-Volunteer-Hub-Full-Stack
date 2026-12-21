import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchEvents } from '../../services/eventService';
import { fetchOrganizationRegistrations } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

const OrganizationDashboardPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const myOrg = user?.organization || null;
  const orgId = user?.organizationId || myOrg?._id;
  const verificationStatus = myOrg?.verificationStatus || 'pending';
  const isVerified = verificationStatus === 'verified';

  useEffect(() => {
    const controller = new AbortController();

    const loadOrgData = async () => {
      if (!orgId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const [eventsRes, regsList] = await Promise.all([
          fetchEvents({ organization: orgId, status: 'all', limit: 50 }, controller.signal),
          fetchOrganizationRegistrations(controller.signal),
        ]);
        setEvents(eventsRes.events);
        setRegistrations(regsList);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Unable to load organization dashboard data.'));
      } finally {
        setLoading(false);
      }
    };

    loadOrgData();
    return () => controller.abort();
  }, [orgId]);

  const activeEvents = events.filter((e) => e.status === 'published');
  const pendingApps = registrations.filter((r) => r.status === 'pending');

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
              <span className="capitalize">{verificationStatus}</span>
            </p>
            <p className="text-xs mt-0.5 text-ink-secondary">
              {isVerified
                ? 'Your organization is verified and can publish volunteering events.'
                : 'Only verified organizations may publish events. You can create and save events as drafts.'}
            </p>
          </div>
        </div>
        <StatusBadge status={verificationStatus} />
      </div>

      {/* Welcome Header */}
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">
            {myOrg?.organizationName || user?.name || 'Organization Portal'}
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

      {error && (
        <div role="alert" className="rounded-xl border border-danger/30 bg-danger-bg p-4 text-sm text-danger">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Events"
          value={loading ? '—' : events.length}
          subtitle="Saved in MongoDB"
          icon={Calendar}
          accent="sky"
        />
        <StatCard
          title="Active Events"
          value={loading ? '—' : activeEvents.length}
          subtitle="Currently published"
          icon={CheckCircle2}
        />
        <StatCard
          title="Total Registrations"
          value={loading ? '—' : registrations.length}
          subtitle="Across your events"
          icon={ClipboardList}
          accent="sky"
        />
        <StatCard
          title="Pending Applications"
          value={loading ? '—' : pendingApps.length}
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

        {loading ? (
          <div className="mt-6 flex items-center gap-2 text-sm text-ink-secondary">
            <Loader2 className="h-4 w-4 animate-spin text-coral" aria-hidden="true" />
            Loading activity...
          </div>
        ) : registrations.length === 0 ? (
          <p className="mt-4 text-sm text-ink-secondary">No volunteer registrations yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-warmborder">
            {registrations.slice(0, 5).map((reg) => (
              <div key={reg.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{reg.volunteerName}</p>
                  <p className="text-xs text-ink-secondary truncate">
                    Applied for {reg.eventDetails?.title || 'Event'} · {formatDate(reg.registeredAt)}
                  </p>
                </div>
                <StatusBadge status={reg.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationDashboardPage;
