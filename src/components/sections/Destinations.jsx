import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { destinations } from '../../data/destinations.js';
import { Container } from '../ui/Container.jsx';

export function Destinations() {
  const featuredDestination = destinations.find((destination) => destination.featured);
  const supportingDestinations = destinations.filter((destination) => !destination.featured);

  return (
    <section className="destinations" aria-labelledby="destinations-title">
      <Container>
        <div className="destinations__intro">
          <div>
            <p className="section-eyebrow">Destinations</p>
            <h2 id="destinations-title">Discover Vietnam and the Heart of Southeast Asia</h2>
          </div>
          <p>
            From Vietnam&apos;s diverse landscapes and vibrant cities to the quieter rhythms of Laos and Cambodia, explore a region shaped by culture, history, nature, and meaningful local connections.
          </p>
        </div>

        <div className="destinations__composition">
          {featuredDestination && (
            <article className="destination destination--featured" id={featuredDestination.id}>
              <img
                className="destination__image"
                src={featuredDestination.image}
                alt={featuredDestination.alt}
              />
              <div className="destination__overlay" aria-hidden="true" />
              <div className="destination__content">
                <p className="destination__region">{featuredDestination.region}</p>
                <h3>{featuredDestination.name}</h3>
                <p className="destination__description">{featuredDestination.description}</p>
                <Link className="destination__cta" to={`/destinations#${featuredDestination.id}`}>
                  {featuredDestination.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          <div className="destinations__supporting">
            {supportingDestinations.map((destination) => (
              <article className="destination destination--supporting" id={destination.id} key={destination.id}>
                <img
                  className="destination__image"
                  src={destination.image}
                  alt={destination.alt}
                />
                <div className="destination__overlay" aria-hidden="true" />
                <div className="destination__content">
                  <p className="destination__region">{destination.region}</p>
                  <h3>{destination.name}</h3>
                  <p className="destination__description">{destination.description}</p>
                  <Link className="destination__cta" to={`/destinations#${destination.id}`}>
                    {destination.cta}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
