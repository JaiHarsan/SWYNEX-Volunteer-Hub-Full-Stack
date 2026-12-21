import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { History, Loader2, RefreshCw } from 'lucide-react';
import { fetchMyRegistrations } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

const RegistrationHistoryPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async (signal) => {
    setLoading(true);
    setError('');
    try {
      const list = await fetchMyRegistrations(signal);
      setRegistrations(list);
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setError(extractApiError(err, 'Failed to load registration history.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadHistory(controller.signal);
    return () => controller.abort();
  }, [loadHistory]);

  const historyRegs = registrations.filter(
    (r) =>
      r.status === 'cancelled' ||
      r.status === 'rejected' ||
      r.eventDetails?.status === 'completed'
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Registration History</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Review your completed volunteering sessions and past or cancelled registrations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadHistory()}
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
          <span className="text-sm">Loading history...</span>
        </div>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-danger/30 bg-danger-bg p-6 text-sm text-danger">
          {error}
        </div>
      ) : historyRegs.length === 0 ? (
        <EmptyState
          icon={History}
          title="No past registrations"
          description="Completed, rejected, or cancelled event registrations will appear here."
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Event Date</th>
                <th className="px-5 py-3.5">Registration</th>
                <th className="px-5 py-3.5">Attendance</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {historyRegs.map((reg) => (
                <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4 font-medium text-navy">
                    {reg.eventDetails?.title || 'Event'}
                  </td>
                  <td className="px-5 py-4 text-ink-secondary">
                    {formatDate(reg.eventDetails?.startDate)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={reg.status} />
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={reg.attendanceStatus} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/volunteer/registrations/${reg.id}`}
                      className="text-xs font-semibold text-coral hover:text-coral-hover"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RegistrationHistoryPage;
