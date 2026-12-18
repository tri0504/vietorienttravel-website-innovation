import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container.jsx';

export function MeetViet() {
  return (
    <section className="meet-viet" aria-labelledby="meet-viet-title">
      <Container>
        <div className="meet-viet__layout">
          <div className="meet-viet__content">
            <p className="section-eyebrow">Meet Viet</p>
            <h2 id="meet-viet-title">
              Travel is more meaningful when you know the people behind it.
            </h2>
            <div className="meet-viet__copy">
              <p>
                Viet Orient Travel is built on a deep connection to Vietnam and the people, places, and experiences
                that make the region special. With local knowledge and years of experience, we believe the best
                journeys go beyond sightseeing—creating opportunities to connect with culture, people, and everyday
                life.
              </p>
              <p>
                Our approach is personal. Every journey begins with listening, understanding what matters to you,
                and drawing on the relationships and experience we&apos;ve built along the way.
              </p>
            </div>
            <Link className="meet-viet__link" to="/about">
              Discover Our Story
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="meet-viet__image meet-viet__image-placeholder"
            role="img"
            aria-label="Placeholder for Viet's photo"
          >
            <span className="meet-viet__placeholder-initial" aria-hidden="true">V</span>
            <span>Meet Viet</span>
            <span className="meet-viet__placeholder-note">Photo to be added</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
