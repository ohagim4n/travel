import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import { DestinationCard } from '../components/DestinationCard';
import './DestinationDetailsPage.css';

export function DestinationDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const destination = DESTINATIONS.find((item) => item.id === id);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  if (!destination) {
    return (
      <section className="section section--white">
        <div className="container">
          <div className="dest-not-found">
            <span className="eyebrow">Destination Not Found</span>
            <h1 className="heading-editorial dest-not-found__title">
              We Could Not Find That Place
            </h1>
            <p className="dest-not-found__desc">
              The destination profile you requested may have moved. Browse our curated
              global atlas to discover other locations.
            </p>
            <Link to="/destinations" className="btn btn--primary">
              <span>Explore All Destinations</span>
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedDestinations = DESTINATIONS.filter(
    (item) => item.id !== destination.id
  ).slice(0, 3);

  return (
    <div className="details-page">
      {/* Large Destination Banner */}
      <section className="details-banner">
        <div className="details-banner__media" aria-hidden="true">
          <img
            src={destination.bannerImage}
            alt={`${destination.name}, ${destination.country}`}
            className="details-banner__img"
          />
          <div className="details-banner__scrim" />
        </div>

        <div className="container details-banner__content">
          <Link to="/destinations" className="details-banner__back">
            <ArrowLeft size={14} strokeWidth={1.7} aria-hidden="true" />
            <span>All Destinations</span>
          </Link>

          <div className="details-banner__meta">
            <span className="details-banner__badge">{destination.category}</span>
            <span className="details-banner__loc">
              <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
              {destination.country} · {destination.region}
            </span>
          </div>

          <h1 className="heading-editorial details-banner__title">{destination.name}</h1>
          <p className="details-banner__subtitle">{destination.shortDescription}</p>
        </div>
      </section>

      {/* Description, Travel Highlights & Key Facts */}
      <section className="section section--white">
        <div className="container">
          <div className="details-overview">
            <div className="details-story">
              <span className="eyebrow">Destination Overview</span>
              <h2 className="heading-editorial details-story__title">
                The Essence of {destination.name}
              </h2>

              <div className="details-story__paragraphs">
                {destination.longDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="details-highlights">
                <h3 className="details-subheading">
                  <Sparkles size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Travel Highlights</span>
                </h3>
                <ul className="details-highlights__list">
                  {destination.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="details-sidebar" aria-label="Destination travel summary">
              <div className="details-facts-card">
                <span className="eyebrow">Travel Notes</span>
                <h3 className="heading-editorial details-facts-card__title">
                  Planning Essentials
                </h3>

                <div className="details-facts-list">
                  <div className="details-fact-row">
                    <Calendar size={17} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="details-fact-label">Best Time to Visit</span>
                      <strong className="details-fact-value">
                        {destination.bestTime}
                      </strong>
                    </div>
                  </div>

                  <div className="details-fact-row">
                    <Clock size={17} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="details-fact-label">Recommended Duration</span>
                      <strong className="details-fact-value">
                        {destination.duration}
                      </strong>
                    </div>
                  </div>

                  <div className="details-fact-row">
                    <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="details-fact-label">Climate &amp; Atmosphere</span>
                      <strong className="details-fact-value">{destination.climate}</strong>
                    </div>
                  </div>

                  <div className="details-fact-row">
                    <Compass size={17} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="details-fact-label">Terrain Category</span>
                      <strong className="details-fact-value">
                        {destination.category}
                      </strong>
                    </div>
                  </div>
                </div>

                <Link to="/destinations" className="btn btn--primary btn--full">
                  <span>Explore More</span>
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section section--surface details-gallery-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Visual Perspective</span>
            <h2 className="heading-editorial section-title">
              {destination.name} Gallery
            </h2>
          </div>

          <div className="details-gallery-grid">
            {destination.gallery.map((imgSrc, idx) => (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                className="details-gallery-item"
                onClick={() => setLightboxImage(imgSrc)}
                aria-label={`View ${destination.name} gallery photo ${idx + 1}`}
              >
                <img
                  src={imgSrc}
                  alt={`${destination.name} scenic view ${idx + 1}`}
                  className="details-gallery-img"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Attractions */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curated Landmarks</span>
            <h2 className="heading-editorial section-title">Popular Attractions</h2>
            <p className="section-subtitle">
              Architectural spaces, natural viewpoints, and quiet corners worth lingering
              in during your stay.
            </p>
          </div>

          <div className="attractions-grid">
            {destination.attractions.map((spot, idx) => (
              <article key={spot.name} className="attraction-card">
                <span className="attraction-card__num">0{idx + 1}</span>
                <h3 className="heading-editorial attraction-card__title">
                  {spot.name}
                </h3>
                <p className="attraction-card__desc">{spot.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore More Destinations */}
      <section className="section section--surface details-more-section">
        <div className="container">
          <div className="section-header section-header--row">
            <div>
              <span className="eyebrow">Continue The Journey</span>
              <h2 className="heading-editorial section-title">
                More Destinations To Discover
              </h2>
            </div>
            <Link to="/destinations" className="btn btn--outline">
              <span>Explore More</span>
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>

          <div className="destinations-grid">
            {relatedDestinations.map((item) => (
              <DestinationCard key={item.id} destination={item} />
            ))}
          </div>
        </div>
      </section>

      {lightboxImage && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged gallery photograph"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxImage(null)}
            aria-label="Close photograph"
          >
            <X size={22} strokeWidth={1.6} />
          </button>
          <img
            src={lightboxImage}
            alt={destination.name}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
