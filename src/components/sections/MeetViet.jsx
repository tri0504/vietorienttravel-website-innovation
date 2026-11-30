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

          <figure className="meet-viet__image">
            <img
              src="/media/people/viet/legacy photo.jpg"
              alt="Viet among friends at an informal gathering in Vietnam."
              loading="lazy"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
