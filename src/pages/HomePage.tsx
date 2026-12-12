import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowRight, Compass, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import {
  DESTINATION_CATEGORIES,
  DESTINATIONS,
  FEATURED_DESTINATIONS,
  TRAVEL_EXPERIENCES,
  TRAVEL_STATS,
  WHY_CHOOSE_US_ITEMS,
} from '../data/travelData';
import type { DestinationCategory } from '../types/travel';
import { DestinationCard } from '../components/DestinationCard';
import { ExperienceCard } from '../components/ExperienceCard';
import { NewsletterSection } from '../components/NewsletterSection';
import './HomePage.css';

const WHY_ICONS = {
  compass: Compass,
  sparkles: Sparkles,
  globe: Globe,
  shield: ShieldCheck,
};

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<'All' | DestinationCategory>('All');
  const navigate = useNavigate();

  const filteredDestinations = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_DESTINATIONS;
    return DESTINATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const scrollToDestinations = () => {
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExperienceExplore = (category: DestinationCategory) => {
    navigate(`/destinations?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section id="hero" className="hero">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/travel/hero-world.jpg"
            alt="Serene alpine lake reflecting snow-dusted peaks at sunrise"
            className="hero__img"
          />
          <div className="hero__scrim" />
        </div>

        <div className="container hero__content">
          <span className="hero__eyebrow">Curated Global Discovery</span>
          <h1 className="hero__title heading-editorial">
            Discover The Beauty Of The World
          </h1>
          <p className="hero__desc">
            Thoughtfully curated destinations, quiet architectural sanctuaries, and
            extraordinary landscapes across continents—crafted for unhurried exploration.
          </p>
          <div className="hero__actions">
            <Link to="/destinations" className="btn btn--white">
              <span>Explore Destinations</span>
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </Link>
            <a href="#experiences" className="btn btn--outline-white">
              <span>Travel Experiences</span>
            </a>
          </div>
        </div>

        <button
          type="button"
          className="hero__scroll-hint"
          onClick={scrollToDestinations}
          aria-label="Scroll to Featured Destinations"
        >
          <span>Scroll</span>
          <ArrowDown size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </section>

      {/* 2. Featured Destinations Section */}
      <section id="destinations" className="section section--white">
        <div className="container">
          <div className="section-header section-header--row">
            <div>
              <span className="eyebrow">Curated Places</span>
              <h2 className="heading-editorial section-title">Featured Destinations</h2>
              <p className="section-subtitle">
                Iconic coastlines, serene mountain valleys, and cultural capitals chosen
                for their timeless sense of place.
              </p>
            </div>

            <div className="home-dest-controls">
              <div
                className="category-filter"
                role="tablist"
                aria-label="Filter featured destinations by category"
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
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <Link to="/destinations" className="home-view-all">
                <span>View All Destinations</span>
                <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Travel Experiences Section */}
      <section id="experiences" className="section section--surface experiences-section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Signature Journeys</span>
            <h2 className="heading-editorial section-title">
              Popular Travel Experiences
            </h2>
            <p className="section-subtitle">
              Choose a rhythm of travel that resonates with your curiosity—from quiet
              sailing routes to high-altitude alpine trails.
            </p>
          </div>

          <div className="experiences-grid">
            {TRAVEL_EXPERIENCES.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                onExploreCategory={handleExperienceExplore}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section id="why-us" className="section section--white">
        <div className="container">
          <div className="why-header">
            <div className="why-header__left">
              <span className="eyebrow">The Meridian Standard</span>
              <h2 className="heading-editorial section-title">Why Choose Us</h2>
            </div>
            <p className="section-subtitle">
              We believe great travel feels calm, intentional, and deeply inspiring. Every
              destination profile is built with clarity and architectural restraint.
            </p>
          </div>

          <div className="why-grid">
            {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
              const IconComponent = WHY_ICONS[item.iconName];
              return (
                <article key={item.id} className="why-card">
                  <div className="why-card__top">
                    <span className="why-card__icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.5} />
                    </span>
                    <span className="why-card__num">0{idx + 1}</span>
                  </div>
                  <h3 className="why-card__title heading-editorial">{item.title}</h3>
                  <p className="why-card__desc">{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="why-stats" aria-label="Travel discovery highlights">
            {TRAVEL_STATS.map((stat) => (
              <div key={stat.label} className="why-stat">
                <strong className="why-stat__value heading-editorial">{stat.value}</strong>
                <span className="why-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter Subscription UI */}
      <NewsletterSection />
    </div>
  );
}
