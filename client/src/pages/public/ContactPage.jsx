import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }
    showToast('Inquiry recorded in prototype mode. Thank you for reaching out!');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-navy">Contact VolunteerHub</h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Questions about organization verification, volunteering events, or the Task 1
              prototype? Send a message using the form.
            </p>
          </div>

          <div className="card-surface p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-coral shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-navy">Support Email</p>
                <p className="text-sm text-ink-secondary">support@volunteerhub.demo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-coral shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-navy">Project Organization</p>
                <p className="text-sm text-ink-secondary">SWYNEX Technologies Internship Program</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink-secondary">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="input-field mt-1.5"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink-secondary">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="input-field mt-1.5"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-medium text-ink-secondary">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                className="input-field mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-ink-secondary">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                className="input-field mt-1.5"
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
