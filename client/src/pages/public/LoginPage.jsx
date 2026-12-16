import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserCheck, Building2, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { extractApiError } from '../../services/api';
import { loginUser } from '../../services/authService';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { loginWithDemoRole, setAuthenticatedUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectByRole = (role) => {
    const requestedPath = location.state?.from?.pathname;
    if (requestedPath && requestedPath.startsWith(`/${role}`)) {
      navigate(requestedPath, { replace: true });
      return;
    }
    if (role === 'admin') navigate('/admin/dashboard', { replace: true });
    else if (role === 'organization') navigate('/organization/dashboard', { replace: true });
    else navigate('/volunteer/dashboard', { replace: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');

    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await loginUser({ email: email.trim(), password });
      const loggedInUser = response?.data?.user;
      const loggedInOrg = response?.data?.organization || null;

      setAuthenticatedUser(loggedInUser, loggedInOrg);
      showToast(`Signed in as ${loggedInUser.name} (${loggedInUser.role}).`);
      redirectByRole(loggedInUser.role);
    } catch (err) {
      setError(
        extractApiError(
          err,
          'Sign in failed. Please verify the backend server is running and try again.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = (role) => {
    const result = loginWithDemoRole(role);
    if (result.success) {
      showToast(`Demo login active: ${result.user.name} (${role}).`);
      redirectByRole(role);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="card-surface p-6 sm:p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy">Sign in to VolunteerHub</h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Access your volunteer, organization, or administrator dashboard.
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
            <label htmlFor="login-email" className="block text-sm font-medium text-ink-secondary">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-field mt-1.5"
              required
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-ink-secondary">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-field pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-ink-muted hover:text-navy"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            <LogIn className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-7 border-t border-warmborder pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-navy text-center">
            Quick Role Demonstration Login
          </p>
          <p className="mt-1 text-xs text-ink-secondary text-center">
            Instant prototype sign-in without backend database credentials.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() => handleQuickDemo('volunteer')}
              className="flex items-center justify-between rounded-lg border border-warmborder bg-cream px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-coral/40 hover:bg-coral-soft"
            >
              <span className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-coral" aria-hidden="true" />
                Demo Volunteer
              </span>
              <span className="text-xs text-ink-secondary">Aarav Mehta</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('organization')}
              className="flex items-center justify-between rounded-lg border border-warmborder bg-cream px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-coral/40 hover:bg-coral-soft"
            >
              <span className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-coral" aria-hidden="true" />
                Demo Organization
              </span>
              <span className="text-xs text-ink-secondary">GreenEarth Initiative</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('admin')}
              className="flex items-center justify-between rounded-lg border border-warmborder bg-cream px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-coral/40 hover:bg-coral-soft"
            >
              <span className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-coral" aria-hidden="true" />
                Demo Administrator
              </span>
              <span className="text-xs text-ink-secondary">Rohan Kulkarni</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-ink-secondary">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-coral hover:text-coral-hover">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
