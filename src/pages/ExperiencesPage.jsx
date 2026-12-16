// Experience listing page built from the shared experience data.
import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container.jsx';
import { ClassicItineraryCard } from '../components/sections/ClassicItineraryCard.jsx';
import { classicItineraries, featuredClassicItinerarySlugs } from '../data/classicItineraries.js';
import { experiences } from '../data/experiences.js';

export function ExperiencesPage() {
  const sampleItineraries = featuredClassicItinerarySlugs
    .map((slug) => classicItineraries.find((itinerary) => itinerary.slug === slug))
    .filter(Boolean);

  useEffect(() => {
    if (window.location.hash === '#sample-journeys') {
      document.getElementById('sample-journeys')?.scrollIntoView();
    }
  }, []);

  return (
    <div className="experiences-page">
      <section className="experiences-page__intro" aria-labelledby="experiences-title">
        <Container className="experiences-page__intro-inner">
          <div>
            <p className="section-eyebrow">The way you travel</p>
            <h1 id="experiences-title">Begin with what moves you.</h1>
          </div>
          <div className="experiences-page__intro-copy">
            <p>
              From living heritage to quiet landscapes and meals shared at the local table, the best journeys begin with a feeling rather than a fixed package.
            </p>
            <a className="button experiences-page__link" href="#sample-journeys">
              See sample journeys
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      <section className="experiences-page__collection" aria-labelledby="experiences-collection-title">
        <Container>
          <div className="experiences-page__heading">
            <div>
              <p className="section-eyebrow">Experiences</p>
              <h2 id="experiences-collection-title">A collection of ways to see the region.</h2>
            </div>
            <p>Each experience can become part of a journey shaped around your curiosity and pace.</p>
          </div>
          <ul className="experiences-page__list">
            {experiences.map((experience, index) => (
              <li key={experience.id}>
                <span>0{index + 1}</span>
                <div>
                  <p>{experience.category}</p>
                  <h3>{experience.title}</h3>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="experiences-page__journeys" id="sample-journeys" aria-labelledby="experiences-journeys-title">
        <Container>
          <div className="experiences-page__journeys-heading">
            <div>
              <p className="section-eyebrow">Sample journeys</p>
              <h2 id="experiences-journeys-title">Ideas shaped by experience.</h2>
            </div>
            <p>
              Drawn from Viet Orient Travel&apos;s historical collection, these journeys are starting points for a
              conversation—not a catalogue of current departures.
            </p>
          </div>
          <div className="experiences-page__journey-grid">
            {sampleItineraries.map((itinerary) => (
              <ClassicItineraryCard
                key={itinerary.slug}
                itinerary={itinerary}
                detailPath={`/classic-itineraries/${itinerary.slug}`}
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
