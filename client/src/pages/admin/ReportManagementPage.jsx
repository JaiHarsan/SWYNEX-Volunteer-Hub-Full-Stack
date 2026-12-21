import { Flag } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const ReportManagementPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Report Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review flagged events, organizations, or user reports.
        </p>
      </div>

      <EmptyState
        icon={Flag}
        title="Report moderation pending backend implementation"
        description="Admin report endpoints (/api/admin/reports) are scheduled for Phase 6 implementation."
      />
    </div>
  );
};

export default ReportManagementPage;
