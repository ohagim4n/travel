import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { DESTINATION_CATEGORIES, GALLERY_PHOTOS } from '../data/travelData';
import type { DestinationCategory } from '../types/travel';
import './GalleryPage.css';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | DestinationCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, visiblePhotos.length]);

  return (
    <div className="gallery-page">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">Visual Journal</span>
            <h1 className="heading-editorial page-hero__title">
              Travel Photography Gallery
            </h1>
            <p className="page-hero__desc">
              A curated collection of coastal light, mountain stillness, and timeless
              architecture captured across our favorite destinations worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="gallery-toolbar">
            <span className="eyebrow">
              {visiblePhotos.length}{' '}
              {visiblePhotos.length === 1 ? 'Photograph' : 'Photographs'}
            </span>

            <div
              className="gallery-filters"
              role="tablist"
              aria-label="Filter gallery photographs by terrain"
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
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveIndex(null);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-grid">
            {visiblePhotos.map((photo, index) => (
              <figure
                key={photo.id}
                className={`gallery-card gallery-card--${photo.orientation}`}
              >
                <button
                  type="button"
                  className="gallery-card__trigger"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${photo.title} in ${photo.location}`}
                >
                  <img
                    src={photo.image}
                    alt={`${photo.title} — ${photo.location}, ${photo.country}`}
                    className="gallery-card__img"
                    loading="lazy"
                  />
                  <div className="gallery-card__overlay">
                    <span className="gallery-card__category">{photo.category}</span>
                    <strong className="heading-editorial gallery-card__title">
                      {photo.title}
                    </strong>
                    <span className="gallery-card__location">
                      <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
                      {photo.location}, {photo.country}
                    </span>
                  </div>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photograph viewer"
          >
            <X size={20} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
              );
            }}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={22} strokeWidth={1.6} />
          </button>

          <div
            className="gallery-lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="gallery-lightbox__img"
            />
            <div className="gallery-lightbox__caption">
              <div>
                <span className="gallery-lightbox__loc">
                  {activePhoto.location}, {activePhoto.country}
                </span>
                <h2 className="heading-editorial gallery-lightbox__title">
                  {activePhoto.title}
                </h2>
              </div>
              <Link
                to={`/destinations/${activePhoto.destinationId}`}
                className="btn btn--white btn--sm"
              >
                <span>View Destination</span>
                <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % visiblePhotos.length);
            }}
            aria-label="Next photograph"
          >
            <ChevronRight size={22} strokeWidth={1.6} />
          </button>
        </div>
      )}
    </div>
  );
}
