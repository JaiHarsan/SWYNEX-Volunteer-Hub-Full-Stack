import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const VolunteerProfilePage = () => {
  const { user, updateCurrentUser } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    bio: user?.bio || '',
    skills: Array.isArray(user?.skills) ? user.skills.join(', ') : '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCurrentUser({
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      bio: form.bio.trim(),
      skills: form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    showToast('Volunteer profile updated in prototype.');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">My Profile</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Keep your contact details and volunteering interests up to date.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-surface p-6 space-y-4">
        <div>
          <label htmlFor="vol-name" className="block text-sm font-medium text-ink-secondary">
            Full Name
          </label>
          <input
            id="vol-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="input-field mt-1.5"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="vol-phone" className="block text-sm font-medium text-ink-secondary">
              Phone
            </label>
            <input
              id="vol-phone"
              type="text"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="input-field mt-1.5"
            />
          </div>
          <div>
            <label htmlFor="vol-city" className="block text-sm font-medium text-ink-secondary">
              City
            </label>
            <input
              id="vol-city"
              type="text"
              value={form.city}
              onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
              className="input-field mt-1.5"
            />
          </div>
        </div>

        <div>
          <label htmlFor="vol-skills" className="block text-sm font-medium text-ink-secondary">
            Skills (comma-separated)
          </label>
          <input
            id="vol-skills"
            type="text"
            value={form.skills}
            onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value }))}
            placeholder="Teaching, First Aid, Event Coordination"
            className="input-field mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="vol-bio" className="block text-sm font-medium text-ink-secondary">
            Bio
          </label>
          <textarea
            id="vol-bio"
            rows={3}
            value={form.bio}
            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
            className="input-field mt-1.5"
          />
        </div>

        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default VolunteerProfilePage;
