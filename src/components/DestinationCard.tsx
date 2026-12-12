import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Destination } from '../types/travel';
import './DestinationCard.css';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="destination-card">
      <Link
        to={`/destinations/${destination.id}`}
        className="destination-card__media-btn"
        aria-label={`Explore ${destination.name}, ${destination.country}`}
      >
        <div className="destination-card__media">
          <img
            src={destination.image}
            alt={`${destination.name}, ${destination.country}`}
            className="destination-card__img"
            loading="lazy"
          />
          <span className="destination-card__badge">{destination.category}</span>
        </div>
      </Link>

      <div className="destination-card__body">
        <div className="destination-card__location">
          <MapPin size={13} strokeWidth={1.7} aria-hidden="true" />
          <span>
            {destination.country} · {destination.region}
          </span>
        </div>

        <h3 className="destination-card__title heading-editorial">
          <Link to={`/destinations/${destination.id}`}>{destination.name}</Link>
        </h3>

        <p className="destination-card__desc">{destination.shortDescription}</p>

        <div className="destination-card__footer">
          <span className="destination-card__season">{destination.bestTime}</span>
          <Link to={`/destinations/${destination.id}`} className="destination-card__action">
            <span>Explore</span>
            <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
