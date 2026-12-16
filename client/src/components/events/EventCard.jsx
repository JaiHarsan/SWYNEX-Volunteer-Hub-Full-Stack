import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight, Building2 } from 'lucide-react';
import { formatDate, formatTimeRange } from '../../utils/formatters';
import StatusBadge from '../common/StatusBadge';

const EventCard = ({ event, basePath = '/events' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const eventId = event.id || event._id;
  const capacity = Number(event.capacity) || 0;
  const registrationCount = Number(event.registrationCount) || 0;
  const spotsLeft = Math.max(0, capacity - registrationCount);
  const fillPercent = capacity > 0 ? Math.min(100, Math.round((registrationCount / capacity) * 100)) : 0;
  const orgName =
    event.organizationName || event.organization?.organizationName || 'Community Organization';

  return (
    <article className="group flex flex-col rounded-2xl border border-warmborder bg-white shadow-sm transition-all hover:border-coral/40 hover:shadow-md overflow-hidden">
      {event.imageUrl && !imgFailed && (
        <div className="h-40 w-full overflow-hidden bg-cream border-b border-warmborder">
          <img
            src={event.imageUrl}
            alt={event.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="border-b border-warmborder bg-cream px-5 py-3.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-md bg-amberbrand-soft px-2.5 py-1 text-xs font-semibold text-warning border border-amberbrand/35">
          {event.category || 'Community'}
        </span>
        <StatusBadge status={event.status || 'published'} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
          <Building2 className="h-3.5 w-3.5 text-navy/60" aria-hidden="true" />
          <span>{orgName}</span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-navy leading-snug">
          <Link to={`${basePath}/${eventId}`} className="transition-colors hover:text-coral">
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-ink-secondary line-clamp-2 flex-1">
          {event.description || 'No description provided.'}
        </p>

        <div className="mt-4 space-y-2 text-xs text-ink-secondary">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
            <span>
              {formatDate(event.startDate)}
              {event.endDate ? ` · ${formatTimeRange(event.startDate, event.endDate)}` : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
            <span>{event.venue || event.location || 'Location TBD'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-navy shrink-0" aria-hidden="true" />
            <span>
              {registrationCount} / {capacity} volunteers ({spotsLeft} spots left)
            </span>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full rounded-full bg-sand overflow-hidden">
          <div
            className="h-full rounded-full bg-coral transition-all"
            style={{ width: `${fillPercent}%` }}
          />
        </div>

        <div className="mt-5 pt-4 border-t border-warmborder/70 flex items-center justify-between">
          <span className="text-xs font-medium text-ink-muted">{event.location || 'Local'}</span>
          <Link
            to={`${basePath}/${eventId}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-coral hover:text-coral-hover"
          >
            View Details
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
