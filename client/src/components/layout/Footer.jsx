import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

const Footer = () => {
  return (
    <footer className="border-t border-warmborder bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo to="/" />
            <p className="mt-3 max-w-md text-sm text-ink-secondary">
              VolunteerHub connects community volunteers with verified organizations running
              educational, environmental, and neighborhood support programs.
            </p>
            <p className="mt-4 text-xs text-ink-muted">
              SWYNEX Technologies Internship – Task 1 Architecture &amp; Starter Prototype.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-navy">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link to="/events" className="transition-colors hover:text-coral">
                  Explore Events
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-coral">
                  Join as Volunteer
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition-colors hover:text-coral">
                  Register Organization
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-coral">
                  Demo Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-navy">Information</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link to="/about" className="transition-colors hover:text-coral">
                  About VolunteerHub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-coral">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-warmborder pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>&copy; {new Date().getFullYear()} VolunteerHub. Built for SWYNEX Technologies Internship.</p>
          <p>Prototype demonstration using sample data.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
