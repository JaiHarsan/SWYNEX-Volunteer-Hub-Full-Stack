import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, CheckCircle2, CalendarSearch, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import EventCard from '../../components/events/EventCard';
import { formatDate } from '../../utils/formatters';

const VolunteerDashboardPage = () => {
  const { user } = useAuth();
  const { events, registrations } = useData();

  const myRegistrations = registrations.filter((r) => r.volunteerId === user?.id);
  const upcomingRegs = myRegistrations.filter((r) => {
    const evt = events.find((e) => e.id === r.eventId);
    return evt && evt.status === 'published' && r.status !== 'cancelled';
  });
  const pendingCount = myRegistrations.filter((r) => r.status === 'pending').length;
  const completedCount = myRegistrations.filter(
    (r) => r.attendanceStatus === 'attended'
  ).length;

  const registeredEventIds = new Set(
    myRegistrations.filter((r) => r.status !== 'cancelled').map((r) => r.eventId)
  );
  const recommendedEvents = events
    .filter((e) => e.status === 'published' && !registeredEventIds.has(e.id))
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Welcome back, {user?.name}</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Track your upcoming volunteering commitments and discover new opportunities.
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Upcoming Events"
          value={upcomingRegs.length}
          subtitle="Active registrations"
          icon={CalendarCheck}
        />
        <StatCard
          title="Pending Approval"
          value={pendingCount}
          subtitle="Awaiting organizer review"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Events Attended"
          value={completedCount}
          subtitle="Verified participation"
          icon={CheckCircle2}
        />
        <StatCard
          title="Open Opportunities"
          value={events.filter((e) => e.status === 'published').length}
          subtitle="Available to join"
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

          {upcomingRegs.length === 0 ? (
            <p className="mt-4 text-sm text-ink-secondary">
              You have no upcoming registrations. Browse events to get started.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-warmborder">
              {upcomingRegs.map((reg) => {
                const evt = events.find((e) => e.id === reg.eventId);
                if (!evt) return null;
                return (
                  <div key={reg.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        to={`/volunteer/registrations/${reg.id}`}
                        className="text-sm font-semibold text-navy hover:text-coral truncate block"
                      >
                        {evt.title}
                      </Link>
                      <p className="text-xs text-ink-secondary">
                        {formatDate(evt.startDate)} · {evt.location}
                      </p>
                    </div>
                    <StatusBadge status={reg.status} />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 card-surface p-6">
          <h2 className="text-base font-semibold text-navy">Recent Activity</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {myRegistrations.slice(0, 4).map((reg) => {
              const evt = events.find((e) => e.id === reg.eventId);
              return (
                <li
                  key={reg.id}
                  className="rounded-xl border border-warmborder bg-cream px-3.5 py-2.5"
                >
                  <p className="font-medium text-navy truncate">
                    {evt?.title || 'Community Event'}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    Status: <span className="capitalize font-medium text-ink">{reg.status}</span> ·{' '}
                    {formatDate(reg.registeredAt)}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Available Opportunities */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy">Recommended Opportunities</h2>
          <Link
            to="/volunteer/events"
            className="inline-flex items-center gap-1 text-sm font-semibold text-coral hover:text-coral-hover"
          >
            Browse all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendedEvents.map((event) => (
            <EventCard key={event.id} event={event} basePath="/volunteer/events" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboardPage;
