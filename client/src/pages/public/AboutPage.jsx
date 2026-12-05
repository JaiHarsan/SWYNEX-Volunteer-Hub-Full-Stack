import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, Users, ArrowRight } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="card-surface p-8 sm:p-10">
        <span className="inline-flex rounded-full bg-coral-soft border border-coral/30 px-3 py-1 text-xs font-semibold text-coral">
          SWYNEX Technologies Internship – Task 1
        </span>
        <h1 className="mt-4 text-3xl font-bold text-navy">About VolunteerHub</h1>
        <p className="mt-4 text-base text-ink-secondary leading-relaxed">
          VolunteerHub is a community volunteer coordination platform designed to bridge the gap
          between civic-minded individuals and verified local organizations. Many community drives
          still rely on fragmented spreadsheets and messaging groups, making capacity tracking and
          volunteer onboarding difficult.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-warmborder bg-cream p-5">
            <Users className="h-6 w-6 text-coral" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-navy">Role-Based Access</h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Dedicated portals for Volunteers, Organizations, and Platform Administrators.
            </p>
          </div>
          <div className="rounded-xl border border-warmborder bg-cream p-5">
            <ShieldCheck className="h-6 w-6 text-navy" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-navy">Verified Organizers</h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Administrators review organization profiles before event publishing is enabled.
            </p>
          </div>
          <div className="rounded-xl border border-warmborder bg-cream p-5">
            <Layers className="h-6 w-6 text-coral" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-navy">MERN Architecture</h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB Mongoose schemas.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-warmborder flex flex-wrap gap-4">
          <Link to="/events" className="btn-primary">
            Browse Events
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn-neutral">
            Contact Team
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
