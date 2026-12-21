import { ShieldCheck } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const OrganizationVerificationPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Organization Verification</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review and approve organization verification requests.
        </p>
      </div>

      <EmptyState
        icon={ShieldCheck}
        title="Organization verification queue pending backend implementation"
        description="GET /api/admin/organizations and PATCH /api/admin/organizations/:id/verify are currently backend starter endpoints (501 Not Implemented) scheduled for Phase 3 / Phase 6."
      />
    </div>
  );
};

export default OrganizationVerificationPage;
