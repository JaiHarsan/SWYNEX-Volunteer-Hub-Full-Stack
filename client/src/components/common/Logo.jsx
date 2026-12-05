import { Link } from 'react-router-dom';
import { HeartHandshake } from 'lucide-react';

const Logo = ({ to = '/', variant = 'dark' }) => {
  const isLight = variant === 'light';

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight focus-visible:outline-coral ${
        isLight ? 'text-white' : 'text-navy'
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-coral text-white shadow-sm">
        <HeartHandshake className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-lg">
        Volunteer<span className="text-coral">Hub</span>
      </span>
    </Link>
  );
};

export default Logo;
