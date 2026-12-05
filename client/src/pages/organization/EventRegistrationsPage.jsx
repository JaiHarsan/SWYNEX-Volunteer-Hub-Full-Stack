import { useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';
import { formatDate } from '../../utils/formatters';

const EventRegistrationsPage = () => {
  const { user } = useAuth();
  const { organizations, events, registrations, updateRegistrationStatus } = useData();
  const { showToast } = useToast();
  const [rejectTargetId, setRejectTargetId] = useState(null);

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];
  const myEvents = events.filter((e) => e.organizationId === myOrg?.id);
  const myEventIds = new Set(myEvents.map((e) => e.id));
  const orgRegistrations = registrations.filter((r) => myEventIds.has(r.eventId));

  const handleApprove = (regId) => {
    updateRegistrationStatus(regId, 'approved');
    showToast('Volunteer registration approved.');
  };

  const handleConfirmReject = () => {
    if (!rejectTargetId) return;
    updateRegistrationStatus(rejectTargetId, 'rejected');
    setRejectTargetId(null);
    showToast('Volunteer registration rejected.', 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Event Registrations</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Approve or decline incoming volunteer applications for your events.
        </p>
      </div>

      {orgRegistrations.length === 0 ? (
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
              {orgRegistrations.map((reg) => {
                const evt = myEvents.find((e) => e.id === reg.eventId);
                return (
                  <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-navy">{reg.volunteerName}</p>
                      <p className="text-xs text-ink-secondary">{reg.volunteerEmail}</p>
                    </td>
                    <td className="px-5 py-4 text-ink">{evt?.title}</td>
                    <td className="px-5 py-4 text-ink-secondary">{formatDate(reg.registeredAt)}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={reg.status} />
                    </td>
                    <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                      {reg.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(reg.id)}
                            className="rounded-lg bg-coral px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-coral-hover"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => setRejectTargetId(reg.id)}
                            className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger-bg"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-ink-muted">Reviewed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(rejectTargetId)}
        title="Reject Volunteer Registration?"
        message="Are you sure you want to decline this volunteer application in the prototype?"
        confirmLabel="Reject"
        onConfirm={handleConfirmReject}
        onCancel={() => setRejectTargetId(null)}
      />
    </div>
  );
};

export default EventRegistrationsPage;
