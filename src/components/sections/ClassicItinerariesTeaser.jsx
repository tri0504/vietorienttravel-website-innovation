import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClassicItineraryCard } from './ClassicItineraryCard.jsx';
import { Container } from '../ui/Container.jsx';
import { classicItineraries, featuredClassicItinerarySlugs } from '../../data/classicItineraries.js';

export function ClassicItinerariesTeaser() {
  const featuredItineraries = featuredClassicItinerarySlugs
    .map((slug) => classicItineraries.find((itinerary) => itinerary.slug === slug))
    .filter(Boolean);

  return (
    <section className="classic-itineraries-teaser" aria-labelledby="classic-itineraries-teaser-title">
      <Container>
        <div className="classic-itineraries-teaser__heading">
          <div>
            <p className="section-eyebrow">From the collection</p>
            <h2 id="classic-itineraries-teaser-title">Journeys Shaped by Experience</h2>
          </div>
          <p>
            Explore sample journeys shaped by years of travel, local knowledge, and meaningful connections across Vietnam and the region.
          </p>
        </div>

        <div className="classic-itineraries-teaser__grid">
          {featuredItineraries.map((itinerary) => (
            <ClassicItineraryCard
              key={itinerary.slug}
              itinerary={itinerary}
              detailPath={`/classic-itineraries/${itinerary.slug}`}
            />
          ))}
        </div>

        <div className="classic-itineraries-teaser__action">
          <Link to="/experiences#sample-journeys">
            Explore sample journeys
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}