import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const SettingsPanel = ({ portalLabel }) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    showToast(`${portalLabel} preferences saved in prototype mode.`);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Account Settings</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage notification preferences for your {portalLabel.toLowerCase()} account.
        </p>
      </div>

      <form onSubmit={handleSave} className="card-surface p-6 space-y-5">
        <div className="rounded-xl bg-cream border border-warmborder p-4 text-sm">
          <p className="font-semibold text-navy">Signed-in Email</p>
          <p className="text-ink-secondary">{user?.email}</p>
        </div>

        <div className="space-y-3">
          <label className="flex items-center justify-between gap-4 rounded-xl border border-warmborder p-4 cursor-pointer transition-colors hover:bg-cream/50">
            <div>
              <p className="text-sm font-medium text-navy">Email Notifications</p>
              <p className="text-xs text-ink-secondary">
                Receive updates about event approvals, registrations, and status changes.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="h-4 w-4 accent-coral"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-xl border border-warmborder p-4 cursor-pointer transition-colors hover:bg-cream/50">
            <div>
              <p className="text-sm font-medium text-navy">Weekly Activity Summary</p>
              <p className="text-xs text-ink-secondary">
                Get a weekly digest of upcoming community activities.
              </p>
            </div>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={(e) => setWeeklyDigest(e.target.checked)}
              className="h-4 w-4 accent-coral"
            />
          </label>
        </div>

        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Preferences
        </button>
      </form>
    </div>
  );
};

export default SettingsPanel;
