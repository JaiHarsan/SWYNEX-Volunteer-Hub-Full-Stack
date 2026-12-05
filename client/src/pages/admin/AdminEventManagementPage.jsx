import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

const AdminEventManagementPage = () => {
  const { events } = useData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Event Management</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Monitor all volunteering events across organizations.
        </p>
      </div>

      <div className="overflow-x-auto card-surface">
        <table className="min-w-full divide-y divide-warmborder text-sm">
          <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
            <tr>
              <th className="px-5 py-3.5">Event</th>
              <th className="px-5 py-3.5">Organization</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5">Capacity</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warmborder/70">
            {events.map((evt) => (
              <tr key={evt.id} className="transition-colors hover:bg-cream/50">
                <td className="px-5 py-4 font-medium text-navy">{evt.title}</td>
                <td className="px-5 py-4 text-ink-secondary">{evt.organizationName}</td>
                <td className="px-5 py-4 text-ink-secondary">{formatDate(evt.startDate)}</td>
                <td className="px-5 py-4 text-ink-secondary">
                  {evt.registrationCount} / {evt.capacity}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={evt.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    to={`/events/${evt.id}`}
                    className="text-xs font-semibold text-coral hover:text-coral-hover"
                  >
                    Public Page
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminEventManagementPage;
