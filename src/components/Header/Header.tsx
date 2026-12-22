import React, { useEffect, useState } from 'react';
import { Home as HomeIcon, Menu, X } from 'lucide-react';
import { BRAND_NAME, NAV_ITEMS } from './Header';
import './Header.css';

interface HeaderProps {
  forceSolid?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ forceSolid = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled || forceSolid ? 'is-scrolled' : 'is-transparent'}`}>
        <div className="container header-inner">
          <a href="#home" className="brand-link" onClick={closeMenu}>
            <span className="brand-badge" aria-hidden="true">
              <HomeIcon size={18} strokeWidth={2.4} />
            </span>
            <span className="brand-text">{BRAND_NAME}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-primary nav-cta">
              Get a Free Quote
            </a>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Placed outside <header> so backdrop-filter never clips fixed drawer height */}
      <div
        className={`drawer-scrim ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="drawer-header">
          <span className="drawer-title">{BRAND_NAME}</span>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="drawer-links">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="drawer-link" onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <a href="#contact" className="btn btn-primary drawer-cta" onClick={closeMenu}>
            Get a Free Quote
          </a>
        </div>
      </aside>
    </>
  );
};
