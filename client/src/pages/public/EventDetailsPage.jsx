import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  ShieldCheck,
  Loader2,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { fetchEventById } from '../../services/eventService';
import { extractApiError } from '../../services/api';
import { formatDate, formatTimeRange } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';

const EventDetailsPage = ({ backPath = '/events' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadEvent = async () => {
      setLoading(true);
      setError('');
      try {
        const fetched = await fetchEventById(id, controller.signal);
        setEvent(fetched);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Unable to load event details.'));
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 flex flex-col items-center justify-center gap-3 text-ink-secondary">
        <Loader2 className="h-7 w-7 animate-spin text-coral" aria-hidden="true" />
        <p className="text-sm font-medium">Loading event details...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-danger-bg text-danger">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-navy">
          {error || 'Event not found'}
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          The event ID may be invalid or the event may have been removed.
        </p>
        <Link to={backPath} className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Events
        </Link>
      </div>
    );
  }

  const org = event.organizationDetails;
  const capacity = Number(event.capacity) || 0;
  const registrationCount = Number(event.registrationCount) || 0;
  const spotsLeft = Math.max(0, capacity - registrationCount);
  const isFull = spotsLeft === 0;
  const fillPercent = capacity > 0 ? Math.min(100, Math.round((registrationCount / capacity) * 100)) : 0;

  const handleRegistrationNotice = () => {
    if (!user) {
      showToast('Please sign in as a volunteer to register for events.', 'info');
      navigate('/login');
      return;
    }
    showToast(
      'Event registration API (/api/registrations) is currently a backend starter endpoint (501) scheduled for Phase 5.',
      'info'
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to={backPath}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Events
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Event Information */}
        <div className="lg:col-span-8 space-y-6">
          <div className="card-surface overflow-hidden">
            {event.imageUrl && !imgFailed && (
              <div className="h-56 w-full overflow-hidden bg-cream border-b border-warmborder">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="bg-cream border-b border-warmborder px-6 py-5 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-md bg-amberbrand-soft border border-amberbrand/35 px-3 py-1 text-xs font-semibold text-warning">
                {event.category}
              </span>
              <StatusBadge status={event.status} />
            </div>

            <div className="p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-navy">{event.title}</h1>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink-secondary">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                  <span>{formatDate(event.startDate)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                  <span>{formatTimeRange(event.startDate, event.endDate)}</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                  <span>{event.venue || event.location}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-warmborder pt-6">
                <h2 className="text-base font-semibold text-navy">About this Opportunity</h2>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          </div>

          {/* Organization Info */}
          <div className="card-surface p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-soft text-navy">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-navy">
                    {org?.organizationName || event.organizationName}
                  </h2>
                  {org?.address && <p className="text-xs text-ink-secondary">{org.address}</p>}
                </div>
              </div>
              {org?.verificationStatus === 'verified' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success-bg border border-success/25 px-2.5 py-1 text-xs font-medium text-success">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Org
                </span>
              )}
            </div>
            {org?.description && (
              <p className="mt-3 text-sm text-ink-secondary">{org.description}</p>
            )}
          </div>
        </div>

        {/* Capacity & Registration Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 card-surface p-6">
            <h2 className="text-base font-semibold text-navy">Volunteer Capacity</h2>

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-ink-secondary">
                <Users className="h-4 w-4 text-navy" aria-hidden="true" />
                Registered
              </span>
              <span className="font-semibold text-navy">
                {registrationCount} / {capacity}
              </span>
            </div>

            <div className="mt-2 h-2 w-full rounded-full bg-sand overflow-hidden">
              <div className="h-full rounded-full bg-coral" style={{ width: `${fillPercent}%` }} />
            </div>

            <p className="mt-2 text-xs text-ink-muted">
              {isFull ? 'Event is currently at full capacity.' : `${spotsLeft} volunteer spots remaining.`}
            </p>

            <div className="mt-6 border-t border-warmborder pt-5 space-y-3">
              {event.status !== 'published' ? (
                <p className="text-sm text-ink-secondary">
                  Registrations are closed because this event is marked as{' '}
                  <strong className="capitalize text-navy">{event.status}</strong>.
                </p>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={isFull}
                    onClick={handleRegistrationNotice}
                    className="btn-primary w-full"
                  >
                    {isFull ? 'Event Full' : user ? 'Register for Event' : 'Sign In to Register'}
                  </button>
                  <div className="flex items-start gap-2 rounded-lg border border-warmborder bg-cream p-3 text-xs text-ink-secondary">
                    <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Volunteer registration persistence (<code>POST /api/registrations</code>) is a
                      starter endpoint (<code>501</code>) planned for Phase 5.
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
