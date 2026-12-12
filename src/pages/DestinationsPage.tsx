import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { DESTINATION_CATEGORIES, DESTINATIONS } from '../data/travelData';
import type { DestinationCategory } from '../types/travel';
import { DestinationCard } from '../components/DestinationCard';
import './DestinationsPage.css';

function isValidCategory(value: string | null): value is DestinationCategory {
  return (
    value === 'Beaches' ||
    value === 'Mountains' ||
    value === 'Cities' ||
    value === 'Nature'
  );
}

export function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const activeCategory: 'All' | DestinationCategory = isValidCategory(initialParam)
    ? initialParam
    : 'All';

  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryChange = (category: 'All' | DestinationCategory) => {
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    handleCategoryChange('All');
  };

  return (
    <div className="destinations-page">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">Curated Global Atlas</span>
            <h1 className="heading-editorial page-hero__title">
              Destinations Around The World
            </h1>
            <p className="page-hero__desc">
              Explore timeless coastal sanctuaries, dramatic alpine passes, quiet cultural
              capitals, and lush wilderness retreats selected for unhurried discovery.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="destinations-controls">
            <div className="destinations-search">
              <Search
                size={18}
                strokeWidth={1.6}
                className="destinations-search__icon"
                aria-hidden="true"
              />
              <input
                type="search"
                className="destinations-search__input"
                placeholder="Search by destination, country, or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search destinations"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="destinations-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                >
                  <X size={16} strokeWidth={1.6} />
                </button>
              )}
            </div>

            <div
              className="destinations-tabs"
              role="tablist"
              aria-label="Filter destinations by category"
            >
              {DESTINATION_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`category-pill ${
                    activeCategory === category ? 'is-active' : ''
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="destinations-meta">
            <span className="eyebrow">
              Showing {filteredDestinations.length} of {DESTINATIONS.length} Destinations
            </span>
            {(activeCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                className="destinations-reset-link"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="destinations-grid">
              {filteredDestinations.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          ) : (
            <div className="destinations-empty">
              <h2 className="heading-editorial destinations-empty__title">
                No Matching Destinations Found
              </h2>
              <p className="destinations-empty__desc">
                Try searching with a different keyword or switching back to all
                categories.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={resetFilters}
              >
                View All Destinations
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
