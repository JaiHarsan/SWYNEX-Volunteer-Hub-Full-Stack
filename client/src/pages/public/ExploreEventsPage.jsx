import { useMemo, useState } from 'react';
import { Search, Filter, CalendarX } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { EVENT_CATEGORIES } from '../../data/mockData';
import EventCard from '../../components/events/EventCard';
import EmptyState from '../../components/common/EmptyState';

const ExploreEventsPage = ({ basePath = '/events' }) => {
  const { events } = useData();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  const locations = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.location)));
    return ['All', ...unique];
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (event.status !== 'published') return false;
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      const matchesLocation =
        selectedLocation === 'All' || event.location === selectedLocation;
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.organizationName.toLowerCase().includes(query);
      return matchesCategory && matchesLocation && matchesSearch;
    });
  }, [events, search, selectedCategory, selectedLocation]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedLocation('All');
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
                placeholder="Search by title, cause, or organization..."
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
                onChange={(e) => setSelectedCategory(e.target.value)}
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
            <select
              id="location-filter"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="input-field py-2"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'All' ? 'All Locations' : loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 flex items-center justify-between text-xs text-ink-secondary">
        <span>
          Showing <strong className="text-navy">{filteredEvents.length}</strong> published event
          {filteredEvents.length === 1 ? '' : 's'}
        </span>
        {(search || selectedCategory !== 'All' || selectedLocation !== 'All') && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-coral hover:text-coral-hover"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={CalendarX}
            title="No matching events found"
            description="Try adjusting your search keywords, category, or city filter."
            action={
              <button type="button" onClick={resetFilters} className="btn-primary">
                Reset Filters
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} basePath={basePath} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ExploreEventsPage;
