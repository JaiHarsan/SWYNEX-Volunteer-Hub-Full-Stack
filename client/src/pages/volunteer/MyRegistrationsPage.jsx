import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Loader2, RefreshCw } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { cancelRegistrationApi, fetchMyRegistrations } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { formatDate } from '../../utils/formatters';

const MyRegistrationsPage = () => {
  const { showToast } = useToast();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const loadRegistrations = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const list = await fetchMyRegistrations(signal);
      setRegistrations(list);
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setError(extractApiError(err, 'Failed to load your registrations.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadRegistrations(controller.signal);
    return () => controller.abort();
  }, [loadRegistrations]);

  const activeRegs = registrations.filter(
    (r) =>
      r.status !== 'cancelled' &&
      r.status !== 'rejected' &&
      r.eventDetails?.status !== 'completed'
  );

  const handleConfirmCancel = async () => {
    if (!cancelTarget || isCancelling) return;
    setIsCancelling(true);
    try {
      await cancelRegistrationApi(cancelTarget.id);
      showToast('Registration cancelled successfully.', 'info');
      setCancelTarget(null);
      await loadRegistrations();
    } catch (err) {
      setCancelTarget(null);
      showToast(extractApiError(err, 'Failed to cancel registration.'), 'error');
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">My Registrations</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage your active volunteering applications and upcoming events.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadRegistrations()}
          disabled={loading}
          className="btn-neutral py-2 self-start sm:self-auto"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 gap-2 text-ink-secondary">
          <Loader2 className="h-6 w-6 animate-spin text-coral" aria-hidden="true" />
          <span className="text-sm">Loading your registrations...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-danger/30 bg-danger-bg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-sm font-medium text-danger">{error}</p>
          <button
            type="button"
            onClick={() => loadRegistrations()}
            className="btn-neutral py-2 shrink-0"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : activeRegs.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No active registrations"
          description="You haven't registered for any upcoming volunteering events yet."
          action={
            <Link to="/volunteer/events" className="btn-primary">
              Explore Events
            </Link>
          }
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Organization</th>
                <th className="px-5 py-3.5">Event Date</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Registered On</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {activeRegs.map((reg) => {
                const evt = reg.eventDetails;
                return (
                  <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                    <td className="px-5 py-4 font-medium text-navy">
                      <div className="flex items-center gap-3">
                        {evt?.imageUrl && (
                          <img
                            src={evt.imageUrl}
                            alt={evt.title}
                            className="h-10 w-10 rounded-lg object-cover border border-warmborder shrink-0"
                          />
                        )}
                        <Link
                          to={`/volunteer/registrations/${reg.id}`}
                          className="hover:text-coral"
                        >
                          {evt?.title || 'Event'}
                        </Link>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {evt?.organizationName || 'Organization'}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">{formatDate(evt?.startDate)}</td>
                    <td className="px-5 py-4 text-ink-secondary">{evt?.location || '—'}</td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {formatDate(reg.registeredAt)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={reg.status} />
                    </td>
                    <td className="px-5 py-4 text-right space-x-3 whitespace-nowrap">
                      <Link
                        to={`/volunteer/registrations/${reg.id}`}
                        className="text-xs font-semibold text-coral hover:text-coral-hover"
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => setCancelTarget(reg)}
                        className="text-xs font-semibold text-danger hover:underline"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(cancelTarget)}
        title="Cancel Registration?"
        message={`Are you sure you want to withdraw from "${cancelTarget?.eventDetails?.title || 'this event'}"?`}
        confirmLabel={isCancelling ? 'Cancelling...' : 'Cancel Registration'}
        onConfirm={handleConfirmCancel}
        onCancel={() => !isCancelling && setCancelTarget(null)}
      />
    </div>
  );
};

export default MyRegistrationsPage;
