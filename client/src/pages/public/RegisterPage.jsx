import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { registerUserApi } from '../../services/api';

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'volunteer',
    organizationName: '',
    phone: '',
    address: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { setAuthenticatedUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');

    if (form.name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (form.role === 'organization') {
      if (form.organizationName.trim().length < 2) {
        setError('Organization name is required.');
        return;
      }
      if (!form.address.trim()) {
        setError('Organization address is required.');
        return;
      }
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
      ...(form.role === 'organization'
        ? {
            organizationName: form.organizationName.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            description: form.description.trim(),
          }
        : {}),
    };

    setIsSubmitting(true);
    try {
      const response = await registerUserApi(payload);
      const createdUser = response?.data?.user;
      const createdOrg = response?.data?.organization || null;

      setAuthenticatedUser(createdUser, createdOrg);
      showToast('Account created successfully! Redirecting to your dashboard.');
      navigate(
        createdUser?.role === 'organization'
          ? '/organization/dashboard'
          : '/volunteer/dashboard'
      );
    } catch (err) {
      const apiError =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        'Registration failed. Please verify the backend server is running and try again.';
      setError(apiError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:py-16">
      <div className="card-surface p-6 sm:p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy">Create your VolunteerHub account</h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Register as a volunteer or an organizing team.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-danger/30 bg-danger-bg px-4 py-3 text-sm text-danger"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <span className="block text-sm font-medium text-ink-secondary">Account Role</span>
            <div className="mt-1.5 grid grid-cols-2 gap-3">
              {['volunteer', 'organization'].map((roleOption) => (
                <button
                  key={roleOption}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, role: roleOption }))}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-semibold capitalize transition-colors ${
                    form.role === roleOption
                      ? 'border-coral bg-coral-soft text-coral'
                      : 'border-warmborder bg-white text-navy hover:bg-cream'
                  }`}
                >
                  {roleOption}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-ink-secondary">
              Full Name
            </label>
            <input
              id="reg-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Sharma"
              className="input-field mt-1.5"
              required
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-ink-secondary">
              Email Address
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input-field mt-1.5"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-ink-secondary">
                Password
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className="input-field mt-1.5"
                required
              />
            </div>

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-sm font-medium text-ink-secondary"
              >
                Confirm Password
              </label>
              <input
                id="reg-confirm-password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="input-field mt-1.5"
                required
              />
            </div>
          </div>

          {form.role === 'organization' && (
            <div className="space-y-4 rounded-xl border border-warmborder bg-cream p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy">
                Organization Details (Verification Pending Until Admin Approval)
              </p>

              <div>
                <label htmlFor="org-name" className="block text-sm font-medium text-ink-secondary">
                  Organization Name
                </label>
                <input
                  id="org-name"
                  name="organizationName"
                  type="text"
                  value={form.organizationName}
                  onChange={handleChange}
                  placeholder="e.g. CleanRivers Foundation"
                  className="input-field mt-1"
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="org-phone" className="block text-sm font-medium text-ink-secondary">
                    Contact Phone
                  </label>
                  <input
                    id="org-phone"
                    name="phone"
                    type="text"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 00000"
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label htmlFor="org-address" className="block text-sm font-medium text-ink-secondary">
                    City / Address
                  </label>
                  <input
                    id="org-address"
                    name="address"
                    type="text"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Indiranagar, Bengaluru"
                    className="input-field mt-1"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="org-desc" className="block text-sm font-medium text-ink-secondary">
                  Mission Description
                </label>
                <textarea
                  id="org-desc"
                  name="description"
                  rows={2}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Briefly describe your community activities..."
                  className="input-field mt-1"
                />
              </div>
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-secondary">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-coral hover:text-coral-hover">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
