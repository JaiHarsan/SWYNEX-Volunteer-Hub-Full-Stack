import { useCallback, useEffect, useState } from 'react';
import { ClipboardList, Loader2, RefreshCw } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import {
  fetchOrganizationRegistrations,
  updateRegistrationStatusApi,
} from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { formatDate } from '../../utils/formatters';

const EventRegistrationsPage = () => {
  const { showToast } = useToast();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rejectTarget, setRejectTarget] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const loadRegistrations = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const list = await fetchOrganizationRegistrations(signal);
      setRegistrations(list);
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setError(extractApiError(err, 'Failed to load event registrations.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadRegistrations(controller.signal);
    return () => controller.abort();
  }, [loadRegistrations]);

  const handleApprove = async (reg) => {
    if (updatingId) return;
    setUpdatingId(reg.id);
    try {
      await updateRegistrationStatusApi(reg.id, 'approved');
      showToast(`Approved ${reg.volunteerName}.`);
      await loadRegistrations();
    } catch (err) {
      showToast(extractApiError(err, 'Failed to approve registration.'), 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget || updatingId) return;
    setUpdatingId(rejectTarget.id);
    try {
      await updateRegistrationStatusApi(rejectTarget.id, 'rejected');
      showToast(`Rejected ${rejectTarget.volunteerName}.`, 'info');
      setRejectTarget(null);
      await loadRegistrations();
    } catch (err) {
      setRejectTarget(null);
      showToast(extractApiError(err, 'Failed to reject registration.'), 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Event Registrations</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Approve or decline incoming volunteer applications for your events.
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
          <span className="text-sm">Loading registrations...</span>
        </div>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-danger/30 bg-danger-bg p-6 text-sm text-danger">
          {error}
        </div>
      ) : registrations.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No registrations yet"
          description="Volunteer applications for your published events will appear here."
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Volunteer</th>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Applied On</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {registrations.map((reg) => (
                <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-navy">{reg.volunteerName}</p>
                    <p className="text-xs text-ink-secondary">{reg.volunteerEmail}</p>
                  </td>
                  <td className="px-5 py-4 text-ink">{reg.eventDetails?.title || 'Event'}</td>
                  <td className="px-5 py-4 text-ink-secondary">{formatDate(reg.registeredAt)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={reg.status} />
                  </td>
                  <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                    {reg.status === 'pending' ? (
                      <>
                        <button
                          type="button"
                          disabled={updatingId === reg.id}
                          onClick={() => handleApprove(reg)}
                          className="rounded-lg bg-coral px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-coral-hover disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === reg.id}
                          onClick={() => setRejectTarget(reg)}
                          className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger-bg disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-ink-muted capitalize">{reg.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(rejectTarget)}
        title="Reject Volunteer Registration?"
        message={`Are you sure you want to decline ${rejectTarget?.volunteerName}'s application?`}
        confirmLabel={updatingId ? 'Rejecting...' : 'Reject'}
        onConfirm={handleConfirmReject}
        onCancel={() => !updatingId && setRejectTarget(null)}
      />
    </div>
  );
};

export default EventRegistrationsPage;
