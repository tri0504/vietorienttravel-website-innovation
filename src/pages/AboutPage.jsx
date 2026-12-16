import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { Container } from '../components/ui/Container.jsx';

const principles = [
  {
    title: 'Experience over time',
    description: 'Decades of experience give Viet Orient Travel a foundation for thoughtful, dependable guidance.',
  },
  {
    title: 'Knowledge of the region',
    description: 'Local expertise helps connect travelers with the character, culture, and everyday life of a place.',
  },
  {
    title: 'Relationships that matter',
    description: 'Long-term relationships keep travel personal and grounded in people, not just itineraries.',
  },
];

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-page__intro" aria-labelledby="about-title">
        <Container className="about-page__intro-inner">
          <div className="about-page__intro-heading">
            <p className="section-eyebrow">Viet Orient Travel</p>
            <h1 id="about-title">Journeys shaped by local knowledge.</h1>
          </div>
          <div className="about-page__intro-copy">
            <p>
              Viet Orient Travel is an established family travel business specializing in handcrafted journeys
              through Vietnam, Laos, and Cambodia, with Vietnam at the heart of what we do.
            </p>
            <p>
              We bring local expertise and personal guidance to travel shaped around each traveler—not a
              one-size-fits-all package.
            </p>
            <Button to="/destinations" className="about-page__intro-action">
              Explore destinations
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="about-page__viet" aria-labelledby="about-viet-title">
        <Container>
          <div className="about-page__viet-heading">
            <p className="section-eyebrow">Meet Viet</p>
            <h2 id="about-viet-title">A personal face for a more personal way to travel.</h2>
            <p>
              Viet represents the people and perspective behind Viet Orient Travel. His role is to make the
              experience feel human from the first conversation: listening carefully, sharing local insight, and
              helping travelers find a journey that feels right for them.
            </p>
          </div>

          <div className="about-page__viet-profile">
            <div className="about-page__portrait-placeholder" role="img" aria-label="Placeholder for Viet's main portrait">
              <span className="about-page__portrait-initial" aria-hidden="true">V</span>
              <span>Main portrait of Viet</span>
              <span className="about-page__portrait-note">Photo to be added</span>
            </div>
            <div className="about-page__viet-copy">
              <h3>Local perspective. Personal guidance.</h3>
              <p>
                Viet’s connection to Vietnam is central to how the company approaches travel. Rather than starting
                with a fixed package, he starts with the traveler: what they are curious about, how they like to
                travel, and what they hope to take away from the experience.
              </p>
              <p>
                From there, Viet brings the conversation back to the region—its culture, people, and places—and
                draws on the local knowledge and trusted relationships that help make a journey meaningful.
              </p>
              <figure className="about-page__legacy-photo">
                <img
                  src="/media/people/viet/legacy photo.jpg"
                  alt="Viet among friends at an informal gathering in Vietnam."
                  loading="lazy"
                />
                <figcaption>A moment with Viet and friends in Vietnam.</figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <section className="about-page__approach" aria-labelledby="about-approach-title">
        <Container>
          <div className="about-page__approach-heading">
            <div>
              <p className="section-eyebrow">Trust, built over time</p>
              <h2 id="about-approach-title">Experience behind the welcome.</h2>
            </div>
            <p>
              Trust is more than a promise. It comes from experience, local understanding, and relationships that
              continue beyond a single journey.
            </p>
          </div>
          <ol className="about-page__principles">
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <span className="about-page__principle-number">0{index + 1}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="about-page__next" aria-labelledby="about-next-title">
        <Container className="about-page__next-inner">
          <div>
            <p className="section-eyebrow">Your journey begins here</p>
            <h2 id="about-next-title">Let’s discover what feels right for you.</h2>
          </div>
          <div className="about-page__next-actions">
            <Button to="/destinations" className="about-page__destination-action">
              Explore destinations
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Link to="/contact" className="about-page__contact-link">
              Get in touch
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
