import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';

const OrganizationProfilePage = () => {
  const { user } = useAuth();
  const { organizations, updateOrganizationProfile } = useData();
  const { showToast } = useToast();

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];

  const [form, setForm] = useState({
    organizationName: myOrg?.organizationName || '',
    email: myOrg?.email || '',
    phone: myOrg?.phone || '',
    address: myOrg?.address || '',
    website: myOrg?.website || '',
    description: myOrg?.description || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!myOrg) return;
    updateOrganizationProfile(myOrg.id, form);
    showToast('Organization profile updated in prototype.');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Organization Profile</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage your public organization details and verification information.
          </p>
        </div>
        <StatusBadge status={myOrg?.verificationStatus} />
      </div>

      <form onSubmit={handleSubmit} className="card-surface p-6 space-y-4">
        <div>
          <label htmlFor="org-prof-name" className="block text-sm font-medium text-ink-secondary">
            Organization Name
          </label>
          <input
            id="org-prof-name"
            type="text"
            value={form.organizationName}
            onChange={(e) => setForm((p) => ({ ...p, organizationName: e.target.value }))}
            className="input-field mt-1.5"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="org-prof-email" className="block text-sm font-medium text-ink-secondary">
              Contact Email
            </label>
            <input
              id="org-prof-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="input-field mt-1.5"
              required
            />
          </div>
          <div>
            <label htmlFor="org-prof-phone" className="block text-sm font-medium text-ink-secondary">
              Phone
            </label>
            <input
              id="org-prof-phone"
              type="text"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="input-field mt-1.5"
            />
          </div>
        </div>

        <div>
          <label htmlFor="org-prof-address" className="block text-sm font-medium text-ink-secondary">
            Address
          </label>
          <input
            id="org-prof-address"
            type="text"
            value={form.address}
            onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
            className="input-field mt-1.5"
            required
          />
        </div>

        <div>
          <label htmlFor="org-prof-website" className="block text-sm font-medium text-ink-secondary">
            Website
          </label>
          <input
            id="org-prof-website"
            type="url"
            value={form.website}
            onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
            className="input-field mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="org-prof-desc" className="block text-sm font-medium text-ink-secondary">
            Description
          </label>
          <textarea
            id="org-prof-desc"
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="input-field mt-1.5"
          />
        </div>

        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Organization Profile
        </button>
      </form>
    </div>
  );
};

export default OrganizationProfilePage;
