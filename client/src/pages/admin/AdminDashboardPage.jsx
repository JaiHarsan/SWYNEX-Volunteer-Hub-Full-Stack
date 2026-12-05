import { Link } from 'react-router-dom';
import { Users, Building2, Calendar, ShieldAlert } from 'lucide-react';
import { useData } from '../../context/DataContext';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';

const AdminDashboardPage = () => {
  const { users, organizations, events, reports } = useData();

  const pendingOrgs = organizations.filter((o) => o.verificationStatus === 'pending');

  return (
    <div className="space-y-8">
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Administrator Overview</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Monitor platform users, verify organizations, and review community reports.
          </p>
        </div>
        <Link to="/admin/verifications" className="btn-primary py-2">
          Review Verifications ({pendingOrgs.length})
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={users.length}
          subtitle="Registered accounts"
          icon={Users}
          accent="sky"
        />
        <StatCard
          title="Total Organizations"
          value={organizations.length}
          subtitle="Partner & pending orgs"
          icon={Building2}
        />
        <StatCard
          title="Total Events"
          value={events.length}
          subtitle="Published, draft & completed"
          icon={Calendar}
          accent="sky"
        />
        <StatCard
          title="Pending Verifications"
          value={pendingOrgs.length}
          subtitle="Awaiting admin approval"
          icon={ShieldAlert}
          accent="amber"
        />
      </div>

      {/* Management Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-navy">Organization Queue</h2>
            <Link
              to="/admin/verifications"
              className="text-xs font-semibold text-coral hover:text-coral-hover"
            >
              Manage all
            </Link>
          </div>
          <div className="mt-4 divide-y divide-warmborder">
            {organizations.map((org) => (
              <div key={org.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">
                    {org.organizationName}
                  </p>
                  <p className="text-xs text-ink-secondary truncate">{org.email}</p>
                </div>
                <StatusBadge status={org.verificationStatus} />
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-navy">Recent Reports</h2>
            <Link
              to="/admin/reports"
              className="text-xs font-semibold text-coral hover:text-coral-hover"
            >
              Review reports
            </Link>
          </div>
          <div className="mt-4 divide-y divide-warmborder">
            {reports.map((rep) => (
              <div key={rep.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{rep.reason}</p>
                  <p className="text-xs text-ink-secondary truncate">
                    Target: {rep.targetTitle} · By {rep.reportedBy}
                  </p>
                </div>
                <StatusBadge status={rep.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
