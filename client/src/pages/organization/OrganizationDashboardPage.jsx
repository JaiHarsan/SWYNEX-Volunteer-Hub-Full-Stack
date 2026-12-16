import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Users,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchEvents } from '../../services/eventService';
import { extractApiError } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

const OrganizationDashboardPage = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const myOrg = user?.organization || null;
  const orgId = user?.organizationId || myOrg?._id;
  const verificationStatus = myOrg?.verificationStatus || 'pending';
  const isVerified = verificationStatus === 'verified';

  useEffect(() => {
    const controller = new AbortController();

    const loadOrgEvents = async () => {
      if (!orgId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const res = await fetchEvents(
          { organization: orgId, status: 'all', limit: 50 },
          controller.signal
        );
        setEvents(res.events);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Unable to load organization events.'));
      } finally {
        setLoading(false);
      }
    };

    loadOrgEvents();
    return () => controller.abort();
  }, [orgId]);

  const activeEvents = events.filter((e) => e.status === 'published');
  const draftEvents = events.filter((e) => e.status === 'draft');
  const totalCapacity = events.reduce((sum, e) => sum + (Number(e.capacity) || 0), 0);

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
                : 'Only verified organizations may publish events. You can create and save events as drafts until an administrator approves your organization.'}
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
            Create volunteering events, manage capacity, and monitor your event listings.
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
          value={loading ? '—' : events.length}
          subtitle="Saved in MongoDB"
          icon={Calendar}
          accent="sky"
        />
        <StatCard
          title="Published Events"
          value={loading ? '—' : activeEvents.length}
          subtitle="Visible to volunteers"
          icon={CheckCircle2}
        />
        <StatCard
          title="Draft Events"
          value={loading ? '—' : draftEvents.length}
          subtitle="Pending publish"
          icon={Calendar}
          accent="amber"
        />
        <StatCard
          title="Total Volunteer Slots"
          value={loading ? '—' : totalCapacity}
          subtitle="Combined capacity"
          icon={Users}
          accent="sky"
        />
      </div>

      {/* Recent Events */}
      <div className="card-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-navy">Your Organization&apos;s Events</h2>
          <Link
            to="/organization/events"
            className="text-xs font-semibold text-coral hover:text-coral-hover"
          >
            Manage all events
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 flex items-center gap-2 text-sm text-ink-secondary">
            <Loader2 className="h-4 w-4 animate-spin text-coral" aria-hidden="true" />
            Loading events...
          </div>
        ) : error ? (
          <div role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger-bg p-4 text-sm text-danger">
            {error}
          </div>
        ) : events.length === 0 ? (
          <p className="mt-4 text-sm text-ink-secondary">
            No events created yet. Click &ldquo;Create Event&rdquo; to add your first event.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-warmborder">
            {events.slice(0, 5).map((evt) => (
              <div key={evt.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <Link
                    to={`/organization/events/${evt.id}/edit`}
                    className="text-sm font-semibold text-navy hover:text-coral truncate block"
                  >
                    {evt.title}
                  </Link>
                  <p className="text-xs text-ink-secondary truncate">
                    {formatDate(evt.startDate)} · {evt.location} · Capacity: {evt.capacity}
                  </p>
                </div>
                <StatusBadge status={evt.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationDashboardPage;
