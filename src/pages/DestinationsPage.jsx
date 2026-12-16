import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Container } from '../components/ui/Container.jsx';
import { destinations } from '../data/destinations.js';

export function DestinationsPage() {
  return (
    <div className="destinations-page">
      <section className="destinations-page__intro" aria-labelledby="destinations-page-title">
        <Container className="destinations-page__intro-inner">
          <div>
            <p className="section-eyebrow">Explore the region</p>
            <h1 id="destinations-page-title">Vietnam at the heart of a wider journey.</h1>
          </div>
          <div className="destinations-page__intro-copy">
            <p>
              Discover Vietnam, Laos, and Cambodia through local knowledge, thoughtful guidance, and the experiences
              that make each place distinct. Begin with one country or let your interests lead across the region.
            </p>
            <nav className="destinations-page__country-nav" aria-label="Jump to a destination">
              {destinations.map((destination) => (
                <a key={destination.id} href={`#${destination.id}`}>
                  {destination.name}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      <section className="destinations-page__collection" aria-label="Countries to explore">
        <Container className="destinations-page__grid">
          {destinations.map((destination, index) => (
            <article
              className={`destinations-page__country${destination.featured ? ' destinations-page__country--featured' : ''}`}
              id={destination.id}
              key={destination.id}
            >
              <div
                className="destinations-page__photo-placeholder"
                role="img"
                aria-label={`Photo placeholder for ${destination.name}`}
              >
                <span className="destinations-page__placeholder-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="destinations-page__placeholder-country" aria-hidden="true">
                  {destination.name}
                </span>
                <span className="destinations-page__placeholder-label" aria-hidden="true">
                  Destination photography
                </span>
              </div>
              <div className="destinations-page__country-copy">
                <p className="destinations-page__region">{destination.region}</p>
                <h2>{destination.name}</h2>
                <p className="destinations-page__description">{destination.description}</p>
                <Link className="destinations-page__country-link" to="/contact">
                  Plan a journey in {destination.name}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="destinations-page__next" aria-labelledby="destinations-next-title">
        <Container className="destinations-page__next-inner">
          <div>
            <p className="section-eyebrow">Start with what inspires you</p>
            <h2 id="destinations-next-title">Your journey can begin in one place—or connect several.</h2>
          </div>
          <Button to="/contact" className="destinations-page__next-action">
            Talk with us about your trip
            <ArrowRight size={18} aria-hidden="true" />
          </Button>
        </Container>
      </section>
    </div>
  );
}
