import { Link } from 'react-router-dom';
import { History } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

const RegistrationHistoryPage = () => {
  const { user } = useAuth();
  const { events, registrations } = useData();

  const historyRegs = registrations.filter((r) => {
    const evt = events.find((e) => e.id === r.eventId);
    return (
      r.volunteerId === user?.id &&
      (r.status === 'cancelled' || r.status === 'rejected' || evt?.status === 'completed')
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Registration History</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review your completed volunteering sessions and past registrations.
        </p>
      </div>

      {historyRegs.length === 0 ? (
        <EmptyState
          icon={History}
          title="No past registrations"
          description="Completed or cancelled event registrations will appear here."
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
              {historyRegs.map((reg) => {
                const evt = events.find((e) => e.id === reg.eventId);
                return (
                  <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                    <td className="px-5 py-4 font-medium text-navy">{evt?.title}</td>
                    <td className="px-5 py-4 text-ink-secondary">{formatDate(evt?.startDate)}</td>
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
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RegistrationHistoryPage;
