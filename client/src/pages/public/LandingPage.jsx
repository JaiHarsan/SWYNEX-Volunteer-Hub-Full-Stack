import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Users,
  Search,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import EventCard from '../../components/events/EventCard';

const LandingPage = () => {
  const { events, organizations } = useData();
  const featuredEvents = events.filter((e) => e.status === 'published').slice(0, 3);

  return (
    <div className="bg-ivory">
      {/* Hero Section */}
      <section className="border-b border-warmborder bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-coral/30 bg-coral-soft px-3.5 py-1 text-xs font-semibold text-coral">
                Community Volunteer Coordination Platform
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-navy sm:text-5xl leading-[1.15]">
                Connect with meaningful local{' '}
                <span className="text-coral">volunteering</span> opportunities.
              </h1>
              <p className="mt-5 text-lg text-ink-secondary max-w-2xl leading-relaxed">
                VolunteerHub brings together dedicated volunteers and verified community
                organizations to coordinate environmental drives, educational workshops, and
                neighborhood relief programs in one transparent workspace.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/events" className="btn-primary px-6 py-3">
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/register" className="btn-secondary px-6 py-3">
                  Join as Volunteer or Organization
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-warmborder bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between border-b border-warmborder pb-4">
                  <h2 className="text-sm font-semibold text-navy">
                    Platform Snapshot (Demo Data)
                  </h2>
                  <span className="rounded-md bg-amberbrand-soft px-2.5 py-1 text-xs font-semibold text-warning border border-amberbrand/35">
                    Task 1 Prototype
                  </span>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-cream p-4 border border-warmborder">
                    <dt className="text-xs font-medium text-ink-secondary">Published Events</dt>
                    <dd className="mt-1.5 text-2xl font-bold text-navy">
                      {events.filter((e) => e.status === 'published').length}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-cream p-4 border border-warmborder">
                    <dt className="text-xs font-medium text-ink-secondary">Partner Organizations</dt>
                    <dd className="mt-1.5 text-2xl font-bold text-navy">
                      {organizations.length}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-coral-soft p-4 border border-coral/25">
                    <dt className="text-xs font-medium text-ink-secondary">Active Spots Filled</dt>
                    <dd className="mt-1.5 text-2xl font-bold text-coral">142+</dd>
                  </div>
                  <div className="rounded-xl bg-cream p-4 border border-warmborder">
                    <dt className="text-xs font-medium text-ink-secondary">Verified Orgs</dt>
                    <dd className="mt-1.5 text-2xl font-bold text-navy">
                      {organizations.filter((o) => o.verificationStatus === 'verified').length}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-navy">Featured Volunteering Events</h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Upcoming community initiatives open for registration.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-coral hover:text-coral-hover"
          >
            View all events
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-warmborder bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-navy">How VolunteerHub Works</h2>
            <p className="mt-2 text-sm text-ink-secondary">
              A structured workflow designed for clarity, accountability, and community trust.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-warmborder bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-navy">
                1. Discover Opportunities
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Browse events by category, city, and available volunteer capacity without clutter.
              </p>
            </div>

            <div className="rounded-2xl border border-warmborder bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral text-white">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-navy">
                2. Register &amp; Track Status
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Submit a registration in one click and follow approval updates from your dashboard.
              </p>
            </div>

            <div className="rounded-2xl border border-warmborder bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-navy">
                3. Verified Coordination
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                Only administrator-verified organizations can publish events, keeping listings
                authentic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="card-surface p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-soft text-coral">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy">For Volunteers</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-coral shrink-0" aria-hidden="true" />
                <span>Filter events by cause, location, and remaining spots.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-coral shrink-0" aria-hidden="true" />
                <span>Manage upcoming commitments and cancel if schedules change.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-coral shrink-0" aria-hidden="true" />
                <span>Maintain a clear record of past volunteering participation.</span>
              </li>
            </ul>
          </div>

          <div className="card-surface p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-soft text-navy">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-navy">For Organizations</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-navy shrink-0" aria-hidden="true" />
                <span>Create and update events with clear capacity limits.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-navy shrink-0" aria-hidden="true" />
                <span>Review incoming volunteer applications and approve or decline.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-navy shrink-0" aria-hidden="true" />
                <span>Build trust with a verified organization badge from platform admins.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
