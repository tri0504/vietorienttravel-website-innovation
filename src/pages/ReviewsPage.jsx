// Review listing page built from the shared guest review data.
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container.jsx';
import { reviews } from '../data/reviews.js';

export function ReviewsPage() {
  return (
    <div className="reviews-page">
      <section className="reviews-page__intro" aria-labelledby="reviews-title">
        <Container className="reviews-page__intro-inner">
          <div>
            <p className="section-eyebrow">Guest stories</p>
            <h1 id="reviews-title">Journeys remembered.</h1>
          </div>
          <p className="reviews-page__intro-copy">
            The best measure of a journey is what stays with you. We are preparing a collection of reflections
            from travelers who have explored Vietnam and Indochina with us.
          </p>
        </Container>
      </section>

      <section className="reviews-page__collection" aria-labelledby="reviews-collection-title">
        <Container>
          <div className="reviews-page__heading">
            <div>
              <p className="section-eyebrow">A note from our travelers</p>
              <h2 id="reviews-collection-title">Experiences, in their own words.</h2>
            </div>
            <p>Every journey is personal. These reflections will share a few of the moments that made them memorable.</p>
          </div>

          {reviews.length > 0 ? (
            <ul className="reviews-page__list">
              {reviews.map((review) => (
                <li className="reviews-page__card" key={review.id}>
                  <blockquote>
                    <p>{review.quote}</p>
                    <footer>
                      <cite>{review.author}</cite>
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          ) : (
            <div className="reviews-page__empty">
              <p>We are gathering reflections from our guests. In the meantime, tell us what kind of journey you are dreaming of.</p>
              <Link className="button reviews-page__contact-link" to="/contact">
                Plan a journey
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
