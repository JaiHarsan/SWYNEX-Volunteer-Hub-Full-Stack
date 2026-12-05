import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { formatDate } from '../../utils/formatters';

const MyRegistrationsPage = () => {
  const { user } = useAuth();
  const { events, registrations, cancelRegistration } = useData();
  const { showToast } = useToast();
  const [cancelTargetId, setCancelTargetId] = useState(null);

  const activeRegs = registrations.filter((r) => {
    const evt = events.find((e) => e.id === r.eventId);
    return (
      r.volunteerId === user?.id &&
      r.status !== 'cancelled' &&
      evt &&
      evt.status !== 'completed'
    );
  });

  const handleConfirmCancel = () => {
    if (!cancelTargetId) return;
    const res = cancelRegistration(cancelTargetId);
    setCancelTargetId(null);
    if (res.success) {
      showToast('Registration cancelled in prototype.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">My Registrations</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage your active volunteering applications and upcoming events.
        </p>
      </div>

      {activeRegs.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No active registrations"
          description="You haven't registered for any upcoming events yet."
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
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {activeRegs.map((reg) => {
                const evt = events.find((e) => e.id === reg.eventId);
                return (
                  <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                    <td className="px-5 py-4 font-medium text-navy">
                      <Link
                        to={`/volunteer/registrations/${reg.id}`}
                        className="hover:text-coral"
                      >
                        {evt?.title}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">{formatDate(evt?.startDate)}</td>
                    <td className="px-5 py-4 text-ink-secondary">{evt?.location}</td>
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
                        onClick={() => setCancelTargetId(reg.id)}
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
        isOpen={Boolean(cancelTargetId)}
        title="Cancel Registration?"
        message="This will withdraw your spot from the event in the prototype."
        confirmLabel="Cancel Registration"
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTargetId(null)}
      />
    </div>
  );
};

export default MyRegistrationsPage;
