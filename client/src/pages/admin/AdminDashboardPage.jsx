import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, Calendar, ShieldAlert, Info } from 'lucide-react';
import { fetchEvents } from '../../services/eventService';
import StatCard from '../../components/common/StatCard';

const AdminDashboardPage = () => {
  const [totalEvents, setTotalEvents] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchEvents({ status: 'all', limit: 1 }, controller.signal)
      .then((res) => setTotalEvents(res.pagination.total))
      .catch(() => setTotalEvents('—'));
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-8">
      <div className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Administrator Overview</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Monitor platform events and manage administrative operations.
          </p>
        </div>
        <Link to="/admin/events" className="btn-primary py-2">
          Manage Events
        </Link>
      </div>

      <div className="rounded-xl border border-warmborder bg-cream p-4 flex items-start gap-3 text-xs text-ink-secondary">
        <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Total Events reflects live MongoDB data from <code>GET /api/events?status=all</code>.
          Admin user, organization verification, and report endpoints (<code>/api/admin/*</code>)
          are backend starter contracts (<code>501 Not Implemented</code>) scheduled for Phase 6.
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value="—"
          subtitle="Pending Phase 6 API"
          icon={Users}
          accent="sky"
        />
        <StatCard
          title="Total Organizations"
          value="—"
          subtitle="Pending Phase 6 API"
          icon={Building2}
        />
        <StatCard
          title="Total Events"
          value={totalEvents === null ? '—' : totalEvents}
          subtitle="Live from MongoDB"
          icon={Calendar}
          accent="sky"
        />
        <StatCard
          title="Pending Verifications"
          value="—"
          subtitle="Pending Phase 6 API"
          icon={ShieldAlert}
          accent="amber"
        />
      </div>
    </div>
  );
};

export default AdminDashboardPage;
