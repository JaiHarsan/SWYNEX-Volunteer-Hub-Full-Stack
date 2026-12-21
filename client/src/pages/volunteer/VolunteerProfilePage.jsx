import { Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const VolunteerProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">My Profile</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Your authenticated volunteer account details from MongoDB.
        </p>
      </div>

      <div className="card-surface p-6 space-y-4">
        <div>
          <p className="text-xs font-medium text-ink-secondary">Full Name</p>
          <p className="mt-1 text-sm font-semibold text-navy">{user?.name || '—'}</p>
        </div>

        <div>
          <p className="text-xs font-medium text-ink-secondary">Email Address</p>
          <p className="mt-1 text-sm font-semibold text-navy">{user?.email || '—'}</p>
        </div>

        <div>
          <p className="text-xs font-medium text-ink-secondary">Account Role</p>
          <p className="mt-1 text-sm font-semibold text-navy capitalize">{user?.role || '—'}</p>
        </div>

        <div className="rounded-xl border border-warmborder bg-cream p-3.5 flex items-start gap-2.5 text-xs text-ink-secondary">
          <Info className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Profile editing (<code>PUT /api/users/profile</code>) is currently a backend starter
            endpoint (<code>501 Not Implemented</code>) scheduled for Phase 2 completion.
          </span>
        </div>
      </div>
    </div>
  );
};

export default VolunteerProfilePage;
