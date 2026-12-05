import { Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';

const VolunteerManagementPage = () => {
  const { user } = useAuth();
  const { organizations, events, registrations } = useData();

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];
  const myEvents = events.filter((e) => e.organizationId === myOrg?.id);
  const myEventIds = new Set(myEvents.map((e) => e.id));
  const approvedRegs = registrations.filter(
    (r) => myEventIds.has(r.eventId) && r.status === 'approved'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Volunteer Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Directory of approved volunteers participating in your organization&apos;s events.
        </p>
      </div>

      {approvedRegs.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No approved volunteers yet"
          description="Approved volunteers will appear here for attendance and coordination."
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Volunteer Name</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Assigned Event</th>
                <th className="px-5 py-3.5">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {approvedRegs.map((reg) => {
                const evt = myEvents.find((e) => e.id === reg.eventId);
                return (
                  <tr key={reg.id} className="transition-colors hover:bg-cream/50">
                    <td className="px-5 py-4 font-medium text-navy">{reg.volunteerName}</td>
                    <td className="px-5 py-4 text-ink-secondary">{reg.volunteerEmail}</td>
                    <td className="px-5 py-4 text-ink">{evt?.title}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={reg.attendanceStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VolunteerManagementPage;
