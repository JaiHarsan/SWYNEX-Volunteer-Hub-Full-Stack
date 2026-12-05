import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmModal from '../../components/common/ConfirmModal';

const UserManagementPage = () => {
  const { user: currentUser } = useAuth();
  const { users, toggleUserActiveStatus } = useData();
  const { showToast } = useToast();
  const [targetUser, setTargetUser] = useState(null);

  const handleConfirmToggle = () => {
    if (!targetUser) return;
    toggleUserActiveStatus(targetUser.id);
    showToast(
      `Account for ${targetUser.name} ${
        targetUser.isActive ? 'suspended' : 'activated'
      } in prototype.`,
      'info'
    );
    setTargetUser(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">User Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          View platform accounts and suspend or reactivate user access.
        </p>
      </div>

      <div className="overflow-x-auto card-surface">
        <table className="min-w-full divide-y divide-warmborder text-sm">
          <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
            <tr>
              <th className="px-5 py-3.5">Name</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warmborder/70">
            {users.map((u) => {
              const isSelf = u.id === currentUser?.id;
              return (
                <tr key={u.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4 font-medium text-navy">{u.name}</td>
                  <td className="px-5 py-4 text-ink-secondary">{u.email}</td>
                  <td className="px-5 py-4 capitalize text-ink">{u.role}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={u.isActive ? 'active' : 'suspended'} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    {isSelf ? (
                      <span className="text-xs text-ink-muted">Current Admin</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setTargetUser(u)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          u.isActive
                            ? 'border border-danger/30 text-danger hover:bg-danger-bg'
                            : 'bg-coral text-white hover:bg-coral-hover'
                        }`}
                      >
                        {u.isActive ? 'Suspend' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={Boolean(targetUser)}
        title={targetUser?.isActive ? 'Suspend User Account?' : 'Activate User Account?'}
        message={`Are you sure you want to ${
          targetUser?.isActive ? 'suspend' : 'reactivate'
        } ${targetUser?.name}'s account in the prototype?`}
        confirmLabel={targetUser?.isActive ? 'Suspend' : 'Activate'}
        variant={targetUser?.isActive ? 'danger' : 'primary'}
        onConfirm={handleConfirmToggle}
        onCancel={() => setTargetUser(null)}
      />
    </div>
  );
};

export default UserManagementPage;
