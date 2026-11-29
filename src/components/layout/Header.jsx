// Site header containing navigation and responsive menu controls.
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { navigationLinks } from '../../data/navigation.js';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        {/* The brand link is always available as the primary way back home. */}
        <Link className="site-header__brand" to="/" aria-label="Viet Orient Travel home">
          <img className="site-header__logo" src="/media/general/vot%20logo.png" alt="" />
        </Link>
        <nav id="primary-navigation" className={`site-header__nav${isMenuOpen ? ' site-header__nav--open' : ''}`} aria-label="Primary navigation">
          {/* Navigation labels and URLs come from data, not duplicated JSX. */}
          {navigationLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === '/'} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        {/* Keep the main conversion visible on spacious layouts and hide it at tablet widths. */}
        <Button className="site-header__cta" to="/contact">Plan Your Journey</Button>
        {/* The menu button is the mobile-navigation hook for a future menu state. */}
        <button
          className="icon-button site-header__menu"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
