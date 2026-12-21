import { ClipboardList } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const EventRegistrationsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Event Registrations</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review and manage volunteer applications for your events.
        </p>
      </div>

      <EmptyState
        icon={ClipboardList}
        title="No registration records available"
        description="Organization registration review endpoints (/api/registrations/*) are currently backend starter contracts (501 Not Implemented) scheduled for Phase 5."
      />
    </div>
  );
};

export default EventRegistrationsPage;
