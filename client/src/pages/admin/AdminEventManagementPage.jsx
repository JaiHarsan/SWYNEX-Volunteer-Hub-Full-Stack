import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Loader2, RefreshCw, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { deleteEventApi, fetchEvents } from '../../services/eventService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { formatDate } from '../../utils/formatters';

const AdminEventManagementPage = () => {
  const { showToast } = useToast();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadAllEvents = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchEvents({ status: 'all', limit: 50 }, signal);
      setEvents(res.events);
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setError(extractApiError(err, 'Failed to load events.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadAllEvents(controller.signal);
    return () => controller.abort();
  }, [loadAllEvents]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteEventApi(deleteTarget.id);
      setEvents((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      showToast(`Deleted "${deleteTarget.title}".`, 'info');
      setDeleteTarget(null);
    } catch (err) {
      showToast(extractApiError(err, 'Failed to delete event.'), 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Event Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Monitor all volunteering events across organizations.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 gap-2 text-ink-secondary">
          <Loader2 className="h-6 w-6 animate-spin text-coral" aria-hidden="true" />
          <span className="text-sm">Loading events...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-danger/30 bg-danger-bg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-sm font-medium text-danger">{error}</p>
          <button type="button" onClick={() => loadAllEvents()} className="btn-neutral py-2 shrink-0">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No events found"
          description="No events have been created on the platform yet."
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Organization</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Capacity</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {events.map((evt) => (
                <tr key={evt.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4 font-medium text-navy">{evt.title}</td>
                  <td className="px-5 py-4 text-ink-secondary">{evt.organizationName}</td>
                  <td className="px-5 py-4 text-ink-secondary">{formatDate(evt.startDate)}</td>
                  <td className="px-5 py-4 text-ink-secondary">
                    {evt.registrationCount} / {evt.capacity}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={evt.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap space-x-3">
                    <Link
                      to={`/events/${evt.id}`}
                      className="text-xs font-semibold text-coral hover:text-coral-hover"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(evt)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-danger hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Event?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Event'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminEventManagementPage;
