import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Globe, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { TRAVEL_STATS, WHY_CHOOSE_US_ITEMS } from '../data/travelData';
import './AboutPage.css';

const WHY_ICONS = {
  compass: Compass,
  sparkles: Sparkles,
  globe: Globe,
  shield: ShieldCheck,
};

export function AboutPage() {
  return (
    <div className="about-page">
      {/* Company Introduction */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">About Meridian</span>
            <h1 className="heading-editorial page-hero__title">
              Curated Travel Discovery With Quiet Architectural Precision
            </h1>
            <p className="page-hero__desc">
              MERIDIAN is an independent travel discovery journal dedicated to connecting
              curious travelers with serene landscapes, historic quarters, and places of
              enduring character across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section section--white">
        <div className="container">
          <div className="about-story">
            <div className="about-story__media">
              <img
                src="/images/travel/exp-cultural.jpg"
                alt="Sunlit Mediterranean limestone courtyard"
                className="about-story__img"
                loading="lazy"
              />
            </div>

            <div className="about-story__content">
              <span className="eyebrow">Our Story</span>
              <h2 className="heading-editorial about-story__title">
                Born From Slow Mornings And Distant Horizons
              </h2>
              <p className="about-story__text">
                Founded by photographers, architectural writers, and regional researchers
                between Zurich, Kyoto, and Lisbon, MERIDIAN began as a quiet antidote to
                crowded itineraries and noisy travel feeds.
              </p>
              <p className="about-story__text">
                Instead of listing thousands of interchangeable spots, we study light,
                seasonality, local craft, and landscape scale—presenting each destination
                as a calm visual essay that invites intentional exploration.
              </p>
              <div className="about-story__actions">
                <Link to="/destinations" className="btn btn--primary">
                  <span>Explore Destinations</span>
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
                <Link to="/gallery" className="btn btn--outline">
                  <span>View Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section--surface about-mv-section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Purpose &amp; Direction</span>
            <h2 className="heading-editorial section-title">Mission &amp; Vision</h2>
          </div>

          <div className="about-mv-grid">
            <article className="about-mv-card">
              <div className="about-mv-card__icon" aria-hidden="true">
                <Target size={20} strokeWidth={1.5} />
              </div>
              <span className="eyebrow">01 · Our Mission</span>
              <h3 className="heading-editorial about-mv-card__title">
                Inspire Thoughtful, Unhurried Discovery
              </h3>
              <p className="about-mv-card__desc">
                To distill complex travel planning into calm, reliable destination profiles
                that highlight seasonal harmony, authentic local landmarks, and meaningful
                cultural context.
              </p>
            </article>

            <article className="about-mv-card">
              <div className="about-mv-card__icon" aria-hidden="true">
                <Eye size={20} strokeWidth={1.5} />
              </div>
              <span className="eyebrow">02 · Our Vision</span>
              <h3 className="heading-editorial about-mv-card__title">
                A World Explored With Depth Over Speed
              </h3>
              <p className="about-mv-card__desc">
                To cultivate a global community of travelers who value preservation,
                architectural craft, and quiet connection with nature—leaving every place
                more respected than found.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Editorial Travel Imagery Strip */}
      <section className="section section--white about-triptych-section">
        <div className="container">
          <div className="about-triptych">
            <div className="about-triptych__item about-triptych__item--wide">
              <img
                src="/images/travel/hero-world.jpg"
                alt="Alpine peaks reflected in calm mountain lake"
                className="about-triptych__img"
                loading="lazy"
              />
            </div>
            <div className="about-triptych__item">
              <img
                src="/images/travel/dest-kyoto.jpg"
                alt="Serene Kyoto temple veranda and bamboo forest"
                className="about-triptych__img"
                loading="lazy"
              />
            </div>
            <div className="about-triptych__item">
              <img
                src="/images/travel/dest-santorini.jpg"
                alt="Whitewashed Santorini cliffs overlooking the Aegean"
                className="about-triptych__img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="section section--surface about-why-section">
        <div className="container">
          <div className="section-header section-header--row">
            <div>
              <span className="eyebrow">The Meridian Approach</span>
              <h2 className="heading-editorial section-title">Why Travel With Us</h2>
            </div>
            <Link to="/contact" className="btn btn--outline">
              <span>Connect With Us</span>
            </Link>
          </div>

          <div className="about-why-grid">
            {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
              const IconComponent = WHY_ICONS[item.iconName];
              return (
                <article key={item.id} className="about-why-card">
                  <div className="about-why-card__top">
                    <span className="about-why-card__icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.5} />
                    </span>
                    <span className="about-why-card__num">0{idx + 1}</span>
                  </div>
                  <h3 className="heading-editorial about-why-card__title">{item.title}</h3>
                  <p className="about-why-card__desc">{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="about-stats">
            {TRAVEL_STATS.map((stat) => (
              <div key={stat.label} className="about-stat">
                <strong className="heading-editorial about-stat__value">
                  {stat.value}
                </strong>
                <span className="about-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
