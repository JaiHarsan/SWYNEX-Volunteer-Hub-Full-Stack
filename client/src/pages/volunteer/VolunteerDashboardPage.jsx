import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, CheckCircle2, CalendarSearch, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchEvents } from '../../services/eventService';
import { fetchMyRegistrations } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import EventCard from '../../components/events/EventCard';
import { formatDate } from '../../utils/formatters';

const VolunteerDashboardPage = () => {
  const { user } = useAuth();

  const [liveEvents, setLiveEvents] = useState([]);
  const [totalPublished, setTotalPublished] = useState(0);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadDashboard = async () => {
      setLoading(true);
      setError('');
      try {
        const [eventsRes, regsList] = await Promise.all([
          fetchEvents({ page: 1, limit: 3 }, controller.signal),
          fetchMyRegistrations(controller.signal),
        ]);
        setLiveEvents(eventsRes.events);
        setTotalPublished(eventsRes.pagination.total ?? eventsRes.events.length);
        setRegistrations(regsList);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Unable to load dashboard data.'));
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
    return () => controller.abort();
  }, []);

  const upcomingRegs = registrations.filter(
    (r) => r.status !== 'cancelled' && r.status !== 'rejected' && r.eventDetails?.status === 'published'
  );
  const pendingCount = registrations.filter((r) => r.status === 'pending').length;
  const attendedCount = registrations.filter((r) => r.attendanceStatus === 'attended').length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Track your volunteering commitments and discover new opportunities.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/volunteer/events" className="btn-primary py-2">
            <CalendarSearch className="h-4 w-4" aria-hidden="true" />
            Explore Events
          </Link>
          <Link to="/volunteer/registrations" className="btn-neutral py-2">
            My Registrations
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-danger/30 bg-danger-bg p-4 text-sm text-danger">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Upcoming Events"
          value={loading ? '—' : upcomingRegs.length}
          subtitle="Active registrations"
          icon={CalendarCheck}
        />
        <StatCard
          title="Pending Approval"
          value={loading ? '—' : pendingCount}
          subtitle="Awaiting organizer review"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Events Attended"
          value={loading ? '—' : attendedCount}
          subtitle="Verified participation"
          icon={CheckCircle2}
        />
        <StatCard
          title="Open Opportunities"
          value={loading ? '—' : totalPublished}
          subtitle="Live published events"
          icon={CalendarSearch}
          accent="sky"
        />
      </div>

      {/* Upcoming Registrations & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-navy">Upcoming Registrations</h2>
            <Link
              to="/volunteer/registrations"
              className="text-xs font-semibold text-coral hover:text-coral-hover"
            >
              View all
            </Link>
          </div>

          {loading ? (
            <div className="mt-4 flex items-center gap-2 text-sm text-ink-secondary">
              <Loader2 className="h-4 w-4 animate-spin text-coral" aria-hidden="true" />
              Loading registrations...
            </div>
          ) : upcomingRegs.length === 0 ? (
            <p className="mt-4 text-sm text-ink-secondary">
              You have no upcoming registrations. Browse events to get started.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-warmborder">
              {upcomingRegs.slice(0, 5).map((reg) => (
                <div key={reg.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <Link
                      to={`/volunteer/registrations/${reg.id}`}
                      className="text-sm font-semibold text-navy hover:text-coral truncate block"
                    >
                      {reg.eventDetails?.title}
                    </Link>
                    <p className="text-xs text-ink-secondary">
                      {formatDate(reg.eventDetails?.startDate)} · {reg.eventDetails?.location}
                    </p>
                  </div>
                  <StatusBadge status={reg.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 card-surface p-6">
          <h2 className="text-base font-semibold text-navy">Recent Activity</h2>
          {loading ? (
            <div className="mt-4 flex items-center gap-2 text-sm text-ink-secondary">
              <Loader2 className="h-4 w-4 animate-spin text-coral" aria-hidden="true" />
              Loading activity...
            </div>
          ) : registrations.length === 0 ? (
            <p className="mt-4 text-sm text-ink-secondary">No registration activity yet.</p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {registrations.slice(0, 4).map((reg) => (
                <li
                  key={reg.id}
                  className="rounded-xl border border-warmborder bg-cream px-3.5 py-2.5"
                >
                  <p className="font-medium text-navy truncate">
                    {reg.eventDetails?.title || 'Community Event'}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    Status: <span className="capitalize font-medium text-ink">{reg.status}</span> ·{' '}
                    {formatDate(reg.registeredAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Available Opportunities (Live API) */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy">Open Volunteering Opportunities</h2>
          <Link
            to="/volunteer/events"
            className="inline-flex items-center gap-1 text-sm font-semibold text-coral hover:text-coral-hover"
          >
            Browse all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4">
          {loading ? (
            <div className="flex items-center gap-2 py-8 text-sm text-ink-secondary">
              <Loader2 className="h-5 w-5 animate-spin text-coral" aria-hidden="true" />
              Loading open opportunities...
            </div>
          ) : liveEvents.length === 0 ? (
            <p className="text-sm text-ink-secondary py-4">
              No published events are currently available.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {liveEvents.map((event) => (
                <EventCard key={event.id} event={event} basePath="/volunteer/events" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboardPage;
