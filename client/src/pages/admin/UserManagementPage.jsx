import { Users } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const UserManagementPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">User Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          View platform accounts and suspend or reactivate user access.
        </p>
      </div>

      <EmptyState
        icon={Users}
        title="Admin user management pending backend implementation"
        description="GET /api/admin/users and PATCH /api/admin/users/:id/status are currently backend starter endpoints (501 Not Implemented) scheduled for Phase 6."
      />
    </div>
  );
};

export default UserManagementPage;
