import { useCallback, useEffect, useState } from 'react';
import { Search, Filter, CalendarX, Loader2, RefreshCw } from 'lucide-react';
import { EVENT_CATEGORIES } from '../../utils/constants';
import { fetchEvents } from '../../services/eventService';
import { extractApiError } from '../../services/api';
import EventCard from '../../components/events/EventCard';
import EmptyState from '../../components/common/EmptyState';

const ExploreEventsPage = ({ basePath = '/events' }) => {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 9, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const loadEvents = useCallback(
    async (signal) => {
      setLoading(true);
      setError('');
      try {
        const params = {
          page,
          limit: 9,
          ...(selectedCategory !== 'All' ? { category: selectedCategory } : {}),
          ...(selectedLocation.trim() ? { location: selectedLocation.trim() } : {}),
          ...(debouncedSearch ? { search: debouncedSearch } : {}),
        };
        const result = await fetchEvents(params, signal);
        setEvents(result.events);
        setPagination(result.pagination);
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        setError(extractApiError(err, 'Failed to load events. Please try again.'));
      } finally {
        setLoading(false);
      }
    },
    [page, selectedCategory, selectedLocation, debouncedSearch]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadEvents(controller.signal);
    return () => controller.abort();
  }, [loadEvents]);

  const resetFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setSelectedCategory('All');
    setSelectedLocation('');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy">
          Explore Volunteering Events
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Discover published opportunities from verified community organizations.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mt-6 rounded-2xl border border-warmborder bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="event-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, description, or city..."
                className="input-field pl-9 py-2"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="category-filter" className="sr-only">
              Filter by category
            </label>
            <div className="relative">
              <Filter
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
                className="input-field pl-9 py-2"
              >
                <option value="All">All Categories</option>
                {EVENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="location-filter" className="sr-only">
              Filter by location
            </label>
            <input
              id="location-filter"
              type="text"
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by city (e.g. Pune)"
              className="input-field py-2"
            />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between text-xs text-ink-secondary">
        <span>
          {loading
            ? 'Loading events...'
            : `Showing ${events.length} of ${pagination.total} published event${
                pagination.total === 1 ? '' : 's'
              }`}
        </span>
        {(search || selectedCategory !== 'All' || selectedLocation) && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-coral hover:text-coral-hover"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* States */}
      {loading ? (
        <div className="mt-12 flex flex-col items-center justify-center py-12 gap-3 text-ink-secondary">
          <Loader2 className="h-7 w-7 animate-spin text-coral" aria-hidden="true" />
          <p className="text-sm font-medium">Fetching volunteering opportunities...</p>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-danger/30 bg-danger-bg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-sm font-medium text-danger">{error}</p>
          <button
            type="button"
            onClick={() => loadEvents()}
            className="btn-neutral py-2 shrink-0"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : events.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={CalendarX}
            title="No matching events found"
            description="No published events match your current filters, or none have been published yet."
            action={
              (search || selectedCategory !== 'All' || selectedLocation) && (
                <button type="button" onClick={resetFilters} className="btn-primary">
                  Reset Filters
                </button>
              )
            }
          />
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} basePath={basePath} />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="btn-neutral py-2 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm font-medium text-navy">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="btn-neutral py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExploreEventsPage;
