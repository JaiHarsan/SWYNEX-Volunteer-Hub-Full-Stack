import { Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';

const OrganizationProfilePage = () => {
  const { user } = useAuth();
  const myOrg = user?.organization || null;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Organization Profile</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Your organization profile details stored in MongoDB.
          </p>
        </div>
        <StatusBadge status={myOrg?.verificationStatus || 'pending'} />
      </div>

      <div className="card-surface p-6 space-y-4">
        <div>
          <p className="text-xs font-medium text-ink-secondary">Organization Name</p>
          <p className="mt-1 text-sm font-semibold text-navy">
            {myOrg?.organizationName || 'Not set'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-ink-secondary">Contact Email</p>
            <p className="mt-1 text-sm font-semibold text-navy">
              {myOrg?.email || user?.email || '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-secondary">Phone</p>
            <p className="mt-1 text-sm font-semibold text-navy">{myOrg?.phone || 'Not provided'}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-ink-secondary">Address</p>
          <p className="mt-1 text-sm font-semibold text-navy">{myOrg?.address || 'Not provided'}</p>
        </div>

        <div>
          <p className="text-xs font-medium text-ink-secondary">Description</p>
          <p className="mt-1 text-sm text-ink-secondary">
            {myOrg?.description || 'No description provided.'}
          </p>
        </div>

        <div className="rounded-xl border border-warmborder bg-cream p-3.5 flex items-start gap-2.5 text-xs text-ink-secondary">
          <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Profile editing (<code>PUT /api/organizations/profile</code>) is currently a backend
            starter endpoint (<code>501 Not Implemented</code>) scheduled for Phase 3.
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrganizationProfilePage;
