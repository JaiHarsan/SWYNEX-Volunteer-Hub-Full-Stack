import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ClipboardList } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState';

const RegistrationDetailsPage = () => {
  const { id } = useParams();

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        to="/volunteer/registrations"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Registrations
      </Link>

      <EmptyState
        icon={ClipboardList}
        title={`Registration #${id} unavailable`}
        description="Registration detail retrieval is pending Phase 5 backend registration API implementation (501 Not Implemented)."
        action={
          <Link to="/volunteer/events" className="btn-primary">
            Explore Events
          </Link>
        }
      />
    </div>
  );
};

export default RegistrationDetailsPage;
