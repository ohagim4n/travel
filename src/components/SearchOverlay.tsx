import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, MapPin, Search, X } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import './SearchOverlay.css';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="search-overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search destinations"
      onClick={handleClose}
    >
      <div className="search-overlay" onClick={(e) => e.stopPropagation()}>
        <div className="container">
          <div className="search-overlay__bar">
            <Search size={20} strokeWidth={1.6} aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              className="search-overlay__input"
              placeholder="Search destinations, countries, or terrains (e.g. Kyoto, Beaches)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search all destinations"
            />
            <button
              type="button"
              className="icon-btn"
              onClick={handleClose}
              aria-label="Close search"
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>

          <div className="search-overlay__results">
            <p className="search-overlay__count eyebrow">
              {results.length === 0
                ? 'No matching destinations'
                : `${results.length} ${results.length === 1 ? 'Destination' : 'Destinations'} Found`}
            </p>

            {results.length > 0 && (
              <div className="search-overlay__grid">
                {results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="search-overlay__item"
                    onClick={() => {
                      handleClose();
                      navigate(`/destinations/${item.id}`);
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="search-overlay__thumb"
                    />
                    <div className="search-overlay__meta">
                      <span className="search-overlay__loc">
                        <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
                        {item.country} · {item.category}
                      </span>
                      <strong className="search-overlay__name heading-editorial">
                        {item.name}
                      </strong>
                    </div>
                    <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
