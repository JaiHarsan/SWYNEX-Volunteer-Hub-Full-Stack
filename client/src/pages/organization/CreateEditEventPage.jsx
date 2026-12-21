import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, ShieldAlert, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { EVENT_CATEGORIES } from '../../utils/constants';
import { createEventApi, fetchEventById, updateEventApi } from '../../services/eventService';
import { extractApiError } from '../../services/api';

const toLocalDateTimeInput = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
};

const CreateEditEventPage = ({ mode = 'create' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const myOrg = user?.organization || null;
  const verificationStatus = myOrg?.verificationStatus || 'pending';
  const isVerified = verificationStatus === 'verified';

  const [form, setForm] = useState({
    title: '',
    category: EVENT_CATEGORIES[0],
    location: '',
    startDate: '',
    endDate: '',
    capacity: 25,
    status: isVerified ? 'published' : 'draft',
    description: '',
    imageUrl: '',
  });
  const [loadingEvent, setLoadingEvent] = useState(mode === 'edit');
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (mode !== 'edit' || !id) return;
    const controller = new AbortController();

    const loadEvent = async () => {
      setLoadingEvent(true);
      setLoadError('');
      try {
        const evt = await fetchEventById(id, controller.signal);
        setForm({
          title: evt.title || '',
          category: evt.category || EVENT_CATEGORIES[0],
          location: evt.location || '',
          startDate: toLocalDateTimeInput(evt.startDate),
          endDate: toLocalDateTimeInput(evt.endDate),
          capacity: evt.capacity || 25,
          status: evt.status || 'draft',
          description: evt.description || '',
          imageUrl: evt.imageUrl || '',
        });
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setLoadError(extractApiError(err, 'Unable to load event for editing.'));
      } finally {
        setLoadingEvent(false);
      }
    };

    loadEvent();
    return () => controller.abort();
  }, [mode, id]);

  if (loadingEvent) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-ink-secondary">
        <Loader2 className="h-6 w-6 animate-spin text-coral" aria-hidden="true" />
        <span className="text-sm">Loading event...</span>
      </div>
    );
  }

  if (mode === 'edit' && loadError) {
    return (
      <div className="card-surface p-8 text-center">
        <h1 className="text-xl font-bold text-navy">{loadError}</h1>
        <Link
          to="/organization/events"
          className="mt-4 inline-block text-sm font-semibold text-coral"
        >
          Back to Manage Events
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');

    if (form.title.trim().length < 3) {
      setError('Event title must be at least 3 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setError('Description must be at least 10 characters.');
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
    const capacityNum = Number(form.capacity);
    if (!Number.isInteger(capacityNum) || capacityNum < 1) {
      setError('Capacity must be a positive whole number of at least 1.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      location: form.location.trim(),
      startDate: new Date(form.startDate).toISOString(),
      endDate: new Date(form.endDate).toISOString(),
      capacity: capacityNum,
      status: form.status,
      ...(form.imageUrl.trim() ? { imageUrl: form.imageUrl.trim() } : {}),
    };

    setIsSubmitting(true);
    try {
      if (mode === 'edit') {
        await updateEventApi(id, payload);
        showToast('Event updated successfully.');
      } else {
        await createEventApi(payload);
        showToast('Event created successfully!');
      }
      navigate('/organization/events');
    } catch (err) {
      setError(extractApiError(err, 'Failed to save event.'));
    } finally {
      setIsSubmitting(false);
    }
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
          Provide clear timing, location, and capacity details for volunteers.
        </p>
      </div>

      {!isVerified && (
        <div className="rounded-xl border border-amberbrand/40 bg-amberbrand-soft p-4 flex items-start gap-3 text-warning text-sm">
          <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Only verified organizations may publish events. Your organization is currently{' '}
            <strong className="capitalize">{verificationStatus}</strong>, so you can save events as{' '}
            <strong>draft</strong>.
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
            placeholder="Describe the event goals, tasks, and what volunteers should expect (min. 10 chars)..."
            className="input-field mt-1.5"
            required
          />
        </div>

        <div>
          <label htmlFor="evt-img" className="block text-sm font-medium text-ink-secondary">
            Banner Image URL (Optional)
          </label>
          <input
            id="evt-img"
            type="url"
            value={form.imageUrl}
            onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))}
            placeholder="https://example.com/banner.jpg"
            className="input-field mt-1.5"
          />
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-primary">
          <Save className="h-4 w-4" aria-hidden="true" />
          {isSubmitting
            ? mode === 'edit'
              ? 'Updating Event...'
              : 'Saving Event...'
            : mode === 'edit'
              ? 'Update Event'
              : 'Save Event'}
        </button>
      </form>
    </div>
  );
};

export default CreateEditEventPage;
