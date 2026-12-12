import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Globe, Mail, Share2, X } from 'lucide-react';
import './Footer.css';

type InfoModalTopic = 'privacy' | 'terms' | null;

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const [modalTopic, setModalTopic] = useState<InfoModalTopic>(null);

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div>
              <Link to="/" className="site-footer__logo">
                <Compass size={20} strokeWidth={1.5} aria-hidden="true" />
                <span>MERIDIAN</span>
              </Link>
              <p className="site-footer__about">
                A modern travel discovery journal curating serene coastal sanctuaries,
                alpine ridges, and timeless cultural capitals around the world.
              </p>
              <div className="site-footer__socials" aria-label="Social media">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://meridiantravel.example.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Global Journal"
                >
                  <Globe size={16} strokeWidth={1.6} />
                </a>
                <a
                  href="mailto:hello@meridiantravel.com"
                  className="site-footer__social-btn"
                  aria-label="Email Meridian"
                >
                  <Mail size={16} strokeWidth={1.6} />
                </a>
                <Link
                  to="/gallery"
                  className="site-footer__social-btn"
                  aria-label="Photography Gallery"
                >
                  <Share2 size={16} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="site-footer__heading">Explore</h3>
              <ul className="site-footer__list">
                <li>
                  <Link to="/" className="site-footer__link">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="site-footer__link">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="site-footer__link">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="site-footer__link">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="site-footer__link">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Categories</h3>
              <ul className="site-footer__list">
                <li>
                  <Link
                    to="/destinations?category=Beaches"
                    className="site-footer__link"
                  >
                    Beaches &amp; Coastlines
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destinations?category=Mountains"
                    className="site-footer__link"
                  >
                    Alpine &amp; Mountains
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destinations?category=Cities"
                    className="site-footer__link"
                  >
                    Cultural Cities
                  </Link>
                </li>
                <li>
                  <Link
                    to="/destinations?category=Nature"
                    className="site-footer__link"
                  >
                    Wilderness &amp; Nature
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Contact &amp; Studios</h3>
              <ul className="site-footer__list">
                <li className="site-footer__text">hello@meridiantravel.com</li>
                <li className="site-footer__text">+41 44 580 24 10</li>
                <li className="site-footer__text">Talstrasse 82, 8001 Zurich</li>
                <li className="site-footer__text">Zurich · Kyoto · Lisbon</li>
              </ul>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p>© {CURRENT_YEAR} MERIDIAN Travel Discovery. All rights reserved.</p>
            <div className="site-footer__legal">
              <button
                type="button"
                className="site-footer__link"
                onClick={() => setModalTopic('privacy')}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                className="site-footer__link"
                onClick={() => setModalTopic('terms')}
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {modalTopic && (
        <div
          className="legal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalTopic(null)}
        >
          <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
            <div className="legal-modal__header">
              <h3 className="heading-editorial" style={{ fontSize: '1.65rem' }}>
                {modalTopic === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalTopic(null)}
                aria-label="Close modal"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>
            <div className="legal-modal__body">
              {modalTopic === 'privacy' ? (
                <>
                  <p>
                    MERIDIAN respects your privacy. Newsletter subscriptions and contact
                    forms on this static site operate entirely in your browser and do not
                    transmit personal data to external servers.
                  </p>
                  <p>
                    For inquiries regarding editorial content or curated destination notes,
                    reach our studio directly at hello@meridiantravel.com.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All destination profiles, seasonal recommendations, and curated
                    travel guides published on MERIDIAN are provided for travel
                    inspiration and informational discovery.
                  </p>
                  <p>
                    Seasonal conditions and attraction hours may vary; always verify
                    local advisories prior to departure.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
