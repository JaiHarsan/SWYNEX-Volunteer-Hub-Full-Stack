import { Users } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const VolunteerManagementPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Volunteer Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Directory of approved volunteers participating in your organization&apos;s events.
        </p>
      </div>

      <EmptyState
        icon={Users}
        title="No volunteer roster available yet"
        description="Volunteer roster and attendance management depend on Phase 5 registration endpoints (currently 501 Not Implemented)."
      />
    </div>
  );
};

export default VolunteerManagementPage;
