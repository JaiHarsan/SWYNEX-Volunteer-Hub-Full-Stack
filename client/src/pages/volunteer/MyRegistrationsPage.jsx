import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const MyRegistrationsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">My Registrations</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage your active volunteering applications and upcoming events.
        </p>
      </div>

      <EmptyState
        icon={ClipboardList}
        title="No registrations available yet"
        description="Volunteer registration persistence (GET /api/registrations/my) is currently a backend starter endpoint (501 Not Implemented) scheduled for Phase 5."
        action={
          <Link to="/volunteer/events" className="btn-primary">
            Explore Events
          </Link>
        }
      />
    </div>
  );
};

export default MyRegistrationsPage;
