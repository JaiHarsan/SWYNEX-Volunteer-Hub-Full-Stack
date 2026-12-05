import { Link } from 'react-router-dom';
import { PlusCircle, Pencil, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

const ManageEventsPage = () => {
  const { user } = useAuth();
  const { organizations, events } = useData();

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];
  const myEvents = events.filter((e) => e.organizationId === myOrg?.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Manage Events</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            View, edit, and monitor volunteer capacity across your organization&apos;s events.
          </p>
        </div>
        <Link to="/organization/events/create" className="btn-primary py-2">
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          New Event
        </Link>
      </div>

      {myEvents.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No events created yet"
          description="Create your first volunteering event to start receiving applications."
          action={
            <Link to="/organization/events/create" className="btn-primary">
              Create Event
            </Link>
          }
        />
      ) : (
        <div className="overflow-x-auto card-surface">
          <table className="min-w-full divide-y divide-warmborder text-sm">
            <thead className="bg-cream text-left text-xs font-semibold uppercase tracking-wider text-navy">
              <tr>
                <th className="px-5 py-3.5">Event Title</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Capacity</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warmborder/70">
              {myEvents.map((evt) => (
                <tr key={evt.id} className="transition-colors hover:bg-cream/50">
                  <td className="px-5 py-4 font-medium text-navy">{evt.title}</td>
                  <td className="px-5 py-4 text-ink-secondary">{evt.category}</td>
                  <td className="px-5 py-4 text-ink-secondary">{formatDate(evt.startDate)}</td>
                  <td className="px-5 py-4 text-ink-secondary">
                    {evt.registrationCount} / {evt.capacity}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={evt.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <Link
                      to={`/organization/events/${evt.id}/edit`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-coral hover:text-coral-hover"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageEventsPage;
