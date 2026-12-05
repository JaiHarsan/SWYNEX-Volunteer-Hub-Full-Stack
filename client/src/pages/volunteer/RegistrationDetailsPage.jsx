import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Building2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate, formatTimeRange } from '../../utils/formatters';

const RegistrationDetailsPage = () => {
  const { id } = useParams();
  const { registrations, events } = useData();

  const reg = registrations.find((r) => r.id === id);
  const evt = reg ? events.find((e) => e.id === reg.eventId) : null;

  if (!reg || !evt) {
    return (
      <div className="card-surface p-8 text-center">
        <h1 className="text-xl font-bold text-navy">Registration not found</h1>
        <Link
          to="/volunteer/registrations"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coral"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Registrations
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        to="/volunteer/registrations"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Registrations
      </Link>

      <div className="card-surface p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-warmborder pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Registration ID: {reg.id}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy">{evt.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={reg.status} />
            <StatusBadge status={reg.attendanceStatus} />
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl bg-cream p-4 border border-warmborder">
            <dt className="text-xs font-medium text-ink-secondary">Organization</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <Building2 className="h-4 w-4 text-coral" aria-hidden="true" />
              {evt.organizationName}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder">
            <dt className="text-xs font-medium text-ink-secondary">Date &amp; Time</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <Calendar className="h-4 w-4 text-coral" aria-hidden="true" />
              {formatDate(evt.startDate)} · {formatTimeRange(evt.startDate, evt.endDate)}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder sm:col-span-2">
            <dt className="text-xs font-medium text-ink-secondary">Venue</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
              {evt.venue || evt.location}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder sm:col-span-2">
            <dt className="text-xs font-medium text-ink-secondary">Submitted Note</dt>
            <dd className="mt-1 text-ink">{reg.notes || 'No notes provided.'}</dd>
          </div>
        </dl>

        <div className="pt-2">
          <Link to={`/volunteer/events/${evt.id}`} className="btn-neutral">
            View Event Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegistrationDetailsPage;
