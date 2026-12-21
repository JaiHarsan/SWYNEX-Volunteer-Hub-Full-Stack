import { useEffect, useState } from 'react';
import { Users, Loader2 } from 'lucide-react';
import { fetchOrganizationRegistrations } from '../../services/registrationService';
import { extractApiError } from '../../services/api';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';

const VolunteerManagementPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const loadApproved = async () => {
      setLoading(true);
      setError('');
      try {
        const list = await fetchOrganizationRegistrations(controller.signal);
        setRegistrations(list.filter((r) => r.status === 'approved'));
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Failed to load volunteer roster.'));
      } finally {
        setLoading(false);
      }
    };

    loadApproved();
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Volunteer Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Directory of approved volunteers participating in your organization&apos;s events.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 gap-2 text-ink-secondary">
          <Loader2 className="h-6 w-6 animate-spin text-coral" aria-hidden="true" />
          <span className="text-sm">Loading volunteer roster...</span>
        </div>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-danger/30 bg-danger-bg p-6 text-sm text-danger">
          {error}
        </div>
      ) : registrations.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No approved volunteers yet"
          description="Volunteers approved in Event Registrations will appear here."
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Volunteer Name</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Assigned Event</th>
                <th className="px-5 py-3.5">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {registrations.map((reg) => (
                <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4 font-medium text-navy">{reg.volunteerName}</td>
                  <td className="px-5 py-4 text-ink-secondary">{reg.volunteerEmail}</td>
                  <td className="px-5 py-4 text-ink">{reg.eventDetails?.title || 'Event'}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={reg.attendanceStatus} />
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

export default VolunteerManagementPage;
