import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatDate, formatTimeRange } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmModal from '../../components/common/ConfirmModal';

const EventDetailsPage = ({ backPath = '/events' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { events, organizations, registrations, registerForEvent, cancelRegistration } = useData();
  const { showToast } = useToast();

  const [notes, setNotes] = useState('');
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);

  const event = events.find((e) => e.id === id);
  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-navy">Event not found</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          The event you are looking for may have been removed or is unavailable.
        </p>
        <Link to={backPath} className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Link>
      </div>
    );
  }

  const organization = organizations.find((o) => o.id === event.organizationId);
  const existingRegistration = user
    ? registrations.find(
        (r) => r.eventId === event.id && r.volunteerId === user.id && r.status !== 'cancelled'
      )
    : null;

  const spotsLeft = Math.max(0, event.capacity - event.registrationCount);
  const isFull = spotsLeft === 0;

  const handleRegister = (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please sign in as a volunteer to register for events.', 'info');
      navigate('/login');
      return;
    }
    if (user.role !== 'volunteer') {
      showToast('Only volunteer accounts can register for events.', 'error');
      return;
    }

    const result = registerForEvent(event.id, user, notes);
    if (!result.success) {
      showToast(result.message, 'error');
      return;
    }

    setNotes('');
    showToast('Registration submitted! Status is currently pending organization review.');
  };

  const handleConfirmCancel = () => {
    if (!existingRegistration) return;
    const result = cancelRegistration(existingRegistration.id);
    setConfirmCancelOpen(false);
    if (result.success) {
      showToast('Your registration has been cancelled.', 'info');
    }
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

              {event.requirements && (
                <div className="mt-6 rounded-xl border border-warmborder bg-cream p-4">
                  <h3 className="text-sm font-semibold text-navy">Volunteer Notes</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{event.requirements}</p>
                </div>
              )}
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
                    {organization?.organizationName || event.organizationName}
                  </h2>
                  <p className="text-xs text-ink-secondary">{organization?.address}</p>
                </div>
              </div>
              {organization?.verificationStatus === 'verified' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success-bg border border-success/25 px-2.5 py-1 text-xs font-medium text-success">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Org
                </span>
              )}
            </div>
            {organization?.description && (
              <p className="mt-3 text-sm text-ink-secondary">{organization.description}</p>
            )}
          </div>
        </div>

        {/* Registration Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 card-surface p-6">
            <h2 className="text-base font-semibold text-navy">Volunteer Capacity</h2>

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-ink-secondary">
                <Users className="h-4 w-4 text-navy" aria-hidden="true" />
                Registered
              </span>
              <span className="font-semibold text-navy">
                {event.registrationCount} / {event.capacity}
              </span>
            </div>

            <div className="mt-2 h-2 w-full rounded-full bg-sand overflow-hidden">
              <div
                className="h-full rounded-full bg-coral"
                style={{
                  width: `${Math.min(100, Math.round((event.registrationCount / event.capacity) * 100))}%`,
                }}
              />
            </div>

            <p className="mt-2 text-xs text-ink-muted">
              {isFull ? 'Event is currently at full capacity.' : `${spotsLeft} volunteer spots remaining.`}
            </p>

            <div className="mt-6 border-t border-warmborder pt-5">
              {existingRegistration ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-success/25 bg-success-bg p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-success">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      You are registered
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-ink-secondary">
                      <span>Status:</span>
                      <StatusBadge status={existingRegistration.status} />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setConfirmCancelOpen(true)}
                    className="w-full rounded-lg border border-danger/30 bg-white px-4 py-2.5 text-sm font-semibold text-danger transition-colors hover:bg-danger-bg"
                  >
                    Cancel Registration
                  </button>
                </div>
              ) : event.status !== 'published' ? (
                <p className="text-sm text-ink-secondary">
                  Registrations are closed because this event is marked as{' '}
                  <strong className="capitalize text-navy">{event.status}</strong>.
                </p>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label htmlFor="reg-notes" className="block text-xs font-medium text-ink-secondary">
                      Optional Note to Organizer
                    </label>
                    <textarea
                      id="reg-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share relevant skills or arrival time..."
                      className="input-field mt-1.5"
                    />
                  </div>
                  <button type="submit" disabled={isFull} className="btn-primary w-full">
                    {isFull ? 'Event Full' : user ? 'Register for Event' : 'Sign In to Register'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmCancelOpen}
        title="Cancel Event Registration?"
        message={`Are you sure you want to cancel your registration for "${event.title}"?`}
        confirmLabel="Yes, Cancel"
        onConfirm={handleConfirmCancel}
        onCancel={() => setConfirmCancelOpen(false)}
      />
    </div>
  );
};

export default EventDetailsPage;
