import { History } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const RegistrationHistoryPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Registration History</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review your completed volunteering sessions and past registrations.
        </p>
      </div>

      <EmptyState
        icon={History}
        title="No registration history available"
        description="Registration history (GET /api/registrations/my) is currently a backend starter endpoint (501 Not Implemented) scheduled for Phase 5."
      />
    </div>
  );
};

export default RegistrationHistoryPage;
