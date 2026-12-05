import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { EVENT_CATEGORIES } from '../../data/mockData';

const CreateEditEventPage = ({ mode = 'create' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { organizations, events, createEvent, updateEvent } = useData();
  const { showToast } = useToast();

  const myOrg =
    organizations.find((o) => o.id === user?.organizationId || o.userId === user?.id) ||
    organizations[0];
  const existingEvent = mode === 'edit' ? events.find((e) => e.id === id) : null;
  const isVerified = myOrg?.verificationStatus === 'verified';

  const [form, setForm] = useState({
    title: existingEvent?.title || '',
    category: existingEvent?.category || EVENT_CATEGORIES[0],
    location: existingEvent?.location || '',
    venue: existingEvent?.venue || '',
    startDate: existingEvent?.startDate ? existingEvent.startDate.slice(0, 16) : '',
    endDate: existingEvent?.endDate ? existingEvent.endDate.slice(0, 16) : '',
    capacity: existingEvent?.capacity || 25,
    status: existingEvent?.status || (isVerified ? 'published' : 'draft'),
    description: existingEvent?.description || '',
    requirements: existingEvent?.requirements || '',
  });
  const [error, setError] = useState('');

  if (mode === 'edit' && !existingEvent) {
    return (
      <div className="card-surface p-8 text-center">
        <h1 className="text-xl font-bold text-navy">Event not found</h1>
        <Link
          to="/organization/events"
          className="mt-4 inline-block text-sm font-semibold text-coral"
        >
          Back to Manage Events
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (form.title.trim().length < 3) {
      setError('Event title must be at least 3 characters.');
      return;
    }
    if (!form.location.trim()) {
      setError('City/location is required.');
      return;
    }
    if (!form.startDate || !form.endDate || new Date(form.endDate) < new Date(form.startDate)) {
      setError('Please provide a valid start and end date/time.');
      return;
    }
    if (Number(form.capacity) < 1) {
      setError('Capacity must be at least 1.');
      return;
    }

    if (mode === 'edit') {
      const res = updateEvent(existingEvent.id, form, myOrg);
      showToast(
        res.savedAsDraftNotice
          ? 'Saved as draft because only verified organizations may publish events.'
          : 'Event updated successfully.'
      );
    } else {
      const res = createEvent(form, myOrg);
      showToast(
        res.savedAsDraftNotice
          ? 'Event created as draft (organization pending verification).'
          : 'Event created successfully!'
      );
    }
    navigate('/organization/events');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        to="/organization/events"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Manage Events
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-navy">
          {mode === 'edit' ? 'Edit Event' : 'Create Volunteering Event'}
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Provide clear timing, venue, and capacity details for volunteers.
        </p>
      </div>

      {!isVerified && (
        <div className="rounded-xl border border-amberbrand/40 bg-amberbrand-soft p-4 flex items-start gap-3 text-warning text-sm">
          <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Only verified organizations may publish events. Your organization is currently{' '}
            <strong className="capitalize">{myOrg?.verificationStatus}</strong>, so events will be
            saved as <strong>draft</strong>.
          </p>
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-lg border border-danger/30 bg-danger-bg p-3.5 text-sm text-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card-surface p-6 space-y-4">
        <div>
          <label htmlFor="evt-title" className="block text-sm font-medium text-ink-secondary">
            Event Title
          </label>
          <input
            id="evt-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="e.g. Weekend Park Cleanup Drive"
            className="input-field mt-1.5"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="evt-category" className="block text-sm font-medium text-ink-secondary">
              Category
            </label>
            <select
              id="evt-category"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="input-field mt-1.5"
            >
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="evt-city" className="block text-sm font-medium text-ink-secondary">
              City / Location
            </label>
            <input
              id="evt-city"
              type="text"
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              placeholder="e.g. Bengaluru"
              className="input-field mt-1.5"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="evt-venue" className="block text-sm font-medium text-ink-secondary">
            Full Venue Address
          </label>
          <input
            id="evt-venue"
            type="text"
            value={form.venue}
            onChange={(e) => setForm((p) => ({ ...p, venue: e.target.value }))}
            placeholder="e.g. Cubbon Park East Gate, Bengaluru"
            className="input-field mt-1.5"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="evt-start" className="block text-sm font-medium text-ink-secondary">
              Start Date &amp; Time
            </label>
            <input
              id="evt-start"
              type="datetime-local"
              value={form.startDate}
              onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
              className="input-field mt-1.5"
              required
            />
          </div>
          <div>
            <label htmlFor="evt-end" className="block text-sm font-medium text-ink-secondary">
              End Date &amp; Time
            </label>
            <input
              id="evt-end"
              type="datetime-local"
              value={form.endDate}
              onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
              className="input-field mt-1.5"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="evt-capacity" className="block text-sm font-medium text-ink-secondary">
              Volunteer Capacity
            </label>
            <input
              id="evt-capacity"
              type="number"
              min={1}
              value={form.capacity}
              onChange={(e) => setForm((p) => ({ ...p, capacity: e.target.value }))}
              className="input-field mt-1.5"
              required
            />
          </div>
          <div>
            <label htmlFor="evt-status" className="block text-sm font-medium text-ink-secondary">
              Event Status
            </label>
            <select
              id="evt-status"
              value={form.status}
              onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              className="input-field mt-1.5"
            >
              <option value="draft">Draft</option>
              <option value="published" disabled={!isVerified}>
                Published {!isVerified ? '(Requires Verified Org)' : ''}
              </option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="evt-desc" className="block text-sm font-medium text-ink-secondary">
            Description
          </label>
          <textarea
            id="evt-desc"
            rows={4}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="input-field mt-1.5"
            required
          />
        </div>

        <div>
          <label htmlFor="evt-req" className="block text-sm font-medium text-ink-secondary">
            Volunteer Guidelines (Optional)
          </label>
          <input
            id="evt-req"
            type="text"
            value={form.requirements}
            onChange={(e) => setForm((p) => ({ ...p, requirements: e.target.value }))}
            placeholder="e.g. Bring a reusable water bottle."
            className="input-field mt-1.5"
          />
        </div>

        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          {mode === 'edit' ? 'Update Event' : 'Save Event'}
        </button>
      </form>
    </div>
  );
};

export default CreateEditEventPage;
