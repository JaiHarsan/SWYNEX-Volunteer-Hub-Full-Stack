import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, CheckCircle2, CalendarSearch, ArrowRight, Loader2, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchEvents } from '../../services/eventService';
import { extractApiError } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import EventCard from '../../components/events/EventCard';

const VolunteerDashboardPage = () => {
  const { user } = useAuth();

  const [liveEvents, setLiveEvents] = useState([]);
  const [totalPublished, setTotalPublished] = useState(0);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [eventsError, setEventsError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadOpportunities = async () => {
      setLoadingEvents(true);
      setEventsError('');
      try {
        const res = await fetchEvents({ page: 1, limit: 3 }, controller.signal);
        setLiveEvents(res.events);
        setTotalPublished(res.pagination.total ?? res.events.length);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setEventsError(extractApiError(err, 'Unable to load open opportunities.'));
      } finally {
        setLoadingEvents(false);
      }
    };

    loadOpportunities();
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Explore published volunteering opportunities across organizations.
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

      <div className="rounded-xl border border-warmborder bg-cream p-4 flex items-start gap-3 text-xs text-ink-secondary">
        <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Event discovery below is live from <code>GET /api/events</code>. Volunteer registration
          endpoints (<code>/api/registrations/*</code>) are currently backend starter contracts (
          <code>501 Not Implemented</code>) scheduled for Phase 5.
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Upcoming Events"
          value="—"
          subtitle="Pending Phase 5 API"
          icon={CalendarCheck}
        />
        <StatCard
          title="Pending Approval"
          value="—"
          subtitle="Pending Phase 5 API"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Events Attended"
          value="—"
          subtitle="Pending Phase 5 API"
          icon={CheckCircle2}
        />
        <StatCard
          title="Open Opportunities"
          value={loadingEvents ? '—' : totalPublished}
          subtitle="Live published events"
          icon={CalendarSearch}
          accent="sky"
        />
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
          {loadingEvents ? (
            <div className="flex items-center gap-2 py-8 text-sm text-ink-secondary">
              <Loader2 className="h-5 w-5 animate-spin text-coral" aria-hidden="true" />
              Loading open opportunities...
            </div>
          ) : eventsError ? (
            <div role="alert" className="rounded-xl border border-danger/30 bg-danger-bg p-4 text-sm text-danger">
              {eventsError}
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
