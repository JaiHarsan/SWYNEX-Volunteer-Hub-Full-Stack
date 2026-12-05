import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmModal from '../../components/common/ConfirmModal';

const OrganizationVerificationPage = () => {
  const { organizations, verifyOrganization } = useData();
  const { showToast } = useToast();
  const [rejectOrg, setRejectOrg] = useState(null);

  const handleApprove = (org) => {
    verifyOrganization(org.id, 'verified');
    showToast(`${org.organizationName} has been verified.`);
  };

  const handleConfirmReject = () => {
    if (!rejectOrg) return;
    verifyOrganization(rejectOrg.id, 'rejected');
    showToast(`${rejectOrg.organizationName} verification rejected.`, 'info');
    setRejectOrg(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Organization Verification</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Only verified organizations may publish events on VolunteerHub.
        </p>
      </div>

      <div className="overflow-x-auto card-surface">
        <table className="min-w-full divide-y divide-warmborder text-sm">
          <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
            <tr>
              <th className="px-5 py-3.5">Organization</th>
              <th className="px-5 py-3.5">Contact</th>
              <th className="px-5 py-3.5">Address</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warmborder/70">
            {organizations.map((org) => (
              <tr key={org.id} className="transition-colors hover:bg-cream/50">
                <td className="px-5 py-4">
                  <p className="font-medium text-navy">{org.organizationName}</p>
                  <p className="text-xs text-ink-secondary max-w-xs truncate">{org.description}</p>
                </td>
                <td className="px-5 py-4 text-ink-secondary">
                  <p>{org.email}</p>
                  <p className="text-xs text-ink-muted">{org.phone}</p>
                </td>
                <td className="px-5 py-4 text-ink-secondary">{org.address}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={org.verificationStatus} />
                </td>
                <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                  {org.verificationStatus !== 'verified' && (
                    <button
                      type="button"
                      onClick={() => handleApprove(org)}
                      className="rounded-lg bg-coral px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-coral-hover"
                    >
                      Approve
                    </button>
                  )}
                  {org.verificationStatus !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => setRejectOrg(org)}
                      className="rounded-lg border border-danger/30 bg-white px-3 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger-bg"
                    >
                      Reject
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={Boolean(rejectOrg)}
        title="Reject Organization Verification?"
        message={`Rejecting "${rejectOrg?.organizationName}" will prevent them from publishing events.`}
        confirmLabel="Reject Organization"
        onConfirm={handleConfirmReject}
        onCancel={() => setRejectOrg(null)}
      />
    </div>
  );
};

export default OrganizationVerificationPage;
