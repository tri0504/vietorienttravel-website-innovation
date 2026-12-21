// Site footer with shared navigation and supporting information.
import { Link } from 'react-router-dom';
import { navigationLinks } from '../../data/navigation.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <Link className="site-footer__brand" to="/">Viet Orient Travel</Link>
            <p>Thoughtfully planned journeys through Vietnam, Laos, and Cambodia.</p>
          </div>
          <div className="site-footer__explore">
            <h2>Explore</h2>
            <nav aria-label="Footer navigation">
              {navigationLinks.map((link) => <Link key={link.path} to={link.path}>{link.label}</Link>)}
            </nav>
          </div>
          <div className="site-footer__contact">
            <h2>Contact</h2>
            <address>
              <p>Floor 5, 353-355 An Duong Vuong, Cho Quan Ward, Ho Chi Minh City, Vietnam</p>
              <a href="tel:+842839244207">+84 28 3924 4207</a>
              <Link to="/contact">Plan your journey</Link>
            </address>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Viet Orient Travel. All rights reserved.</p>
          <ul aria-label="Legal information">
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
