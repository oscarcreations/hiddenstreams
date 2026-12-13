import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/episodes', label: 'Episodes' },
  { to: '/guests', label: 'Guests' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setShowMenu(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const headerClasses = [
    'header-section',
    'hs-header',
    'position-fixed',
    'top-0',
    'start-0',
    'end-0',
    'w-100',
    isScrolled ? 'is-scrolled' : '',
    showMenu ? 'menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClasses}>
      <div className="container">
        <nav
          className="nav-wrapper d-flex align-items-center justify-content-between px-0"
          aria-label="Primary navigation"
        >
          <BrandMark />

          <div
            className={`menu-toggler d-flex align-items-center justify-content-lg-end flex-lg-row flex-column gap-xxl-8 gap-6 ${
              showMenu ? 'active' : ''
            }`}
          >
            <div className="nav-menu-wrapper">
              <ul className="nav-menu d-lg-flex align-items-center gap-xxl-7 gap-xl-5 gap-4">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to} className="menu-item">
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setShowMenu(false)}
                      className={({ isActive }) =>
                        `hs-nav-link fs-base ${isActive ? 'active fw-medium' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hs-header-cta flex-shrink-0">
              <Link
                to="/donate"
                onClick={() => setShowMenu(false)}
                className="bttn-1"
                aria-label="Support Hidden Streams"
              >
                <span className="text-nowrap fw-semibold">Support Us</span>
                <span className="icon icon-right">
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            className={`navbar-toggler-btn hs-hamburger d-lg-none ${
              showMenu ? 'open' : ''
            }`}
            aria-label={showMenu ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={showMenu}
            onClick={() => setShowMenu((prev) => !prev)}
          >
            <span />
            <span />
            <span />
            <span />
          </button>
        </nav>
      </div>
    </header>
  );
};
