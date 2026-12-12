import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Compass, Menu, Search, X } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <div className="site-header__left">
            <button
              type="button"
              className="site-header__hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} strokeWidth={1.6} />
            </button>
            <Link to="/" className="site-logo" aria-label="MERIDIAN Home">
              <Compass size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>MERIDIAN</span>
            </Link>
          </div>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search destinations"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>

            <Link to="/destinations" className="btn btn--primary btn--sm site-header__cta">
              <span>Explore</span>
              <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu-drawer__header">
              <span className="site-logo">
                <Compass size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>MERIDIAN</span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={22} strokeWidth={1.6} />
              </button>
            </div>

            <nav className="mobile-menu-drawer__links" aria-label="Mobile links">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`mobile-menu-drawer__link ${
                    location.pathname === item.to ? 'is-active' : ''
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={16} strokeWidth={1.5} />
                </Link>
              ))}
            </nav>

            <div className="mobile-menu-drawer__footer">
              <button
                type="button"
                className="btn btn--outline btn--full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
              >
                <Search size={15} />
                <span>Search Destinations</span>
              </button>
              <Link
                to="/destinations"
                className="btn btn--primary btn--full"
                onClick={() => setMobileOpen(false)}
              >
                <span>Explore Destinations</span>
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
