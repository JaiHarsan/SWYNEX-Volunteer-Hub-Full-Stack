import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Building2, Loader2, AlertCircle } from 'lucide-react';
import { fetchRegistrationById } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate, formatTimeRange } from '../../utils/formatters';

const RegistrationDetailsPage = () => {
  const { id } = useParams();
  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadRegistration = async () => {
      setLoading(true);
      setError('');
      try {
        const reg = await fetchRegistrationById(id, controller.signal);
        setRegistration(reg);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Unable to load registration details.'));
      } finally {
        setLoading(false);
      }
    };

    loadRegistration();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-ink-secondary">
        <Loader2 className="h-6 w-6 animate-spin text-coral" aria-hidden="true" />
        <span className="text-sm">Loading registration details...</span>
      </div>
    );
  }

  if (error || !registration) {
    return (
      <div className="card-surface p-8 text-center max-w-2xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-danger-bg text-danger">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-navy">
          {error || 'Registration not found'}
        </h1>
        <Link
          to="/volunteer/registrations"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coral"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Registrations
        </Link>
      </div>
    );
  }

  const evt = registration.eventDetails;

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
              Registered On: {formatDate(registration.registeredAt)}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy">{evt?.title || 'Event'}</h1>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={registration.status} />
            <StatusBadge status={registration.attendanceStatus} />
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl bg-cream p-4 border border-warmborder">
            <dt className="text-xs font-medium text-ink-secondary">Organization</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <Building2 className="h-4 w-4 text-coral" aria-hidden="true" />
              {evt?.organizationName || 'Organization'}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder">
            <dt className="text-xs font-medium text-ink-secondary">Date &amp; Time</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <Calendar className="h-4 w-4 text-coral" aria-hidden="true" />
              {formatDate(evt?.startDate)}
              {evt?.endDate ? ` · ${formatTimeRange(evt.startDate, evt.endDate)}` : ''}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder sm:col-span-2">
            <dt className="text-xs font-medium text-ink-secondary">Location</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold text-navy">
              <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
              {evt?.venue || evt?.location || '—'}
            </dd>
          </div>

          <div className="rounded-xl bg-cream p-4 border border-warmborder sm:col-span-2">
            <dt className="text-xs font-medium text-ink-secondary">Submitted Note</dt>
            <dd className="mt-1 text-ink">{registration.notes || 'No notes provided.'}</dd>
          </div>
        </dl>

        {evt?.id && (
          <div className="pt-2">
            <Link to={`/volunteer/events/${evt.id}`} className="btn-neutral">
              View Event Page
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationDetailsPage;
