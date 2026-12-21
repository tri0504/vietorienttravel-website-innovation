import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '../components/ui/Container.jsx';

const contactChannels = [
  { label: 'Office', value: 'Floor 5, 353-355 An Duong Vuong, Cho Quan Ward, Ho Chi Minh City, Vietnam', icon: MapPin },
  { label: 'Call', value: '+84 28 3924 4207', href: 'tel:+842839244207', icon: Phone },
  { label: 'Email', value: 'Email address to be confirmed', detail: 'Send your trip details through the inquiry form.', icon: Mail },
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="contact-page">
      <section className="contact-page__intro" aria-labelledby="contact-title">
        <Container className="contact-page__intro-inner">
          <div className="contact-page__intro-copy">
            <p className="section-eyebrow">Start a conversation</p>
            <h1 id="contact-title">Tell us what you’re imagining.</h1>
            <p>
              A place you’ve always wanted to see, a story you want to understand, or simply a few days to slow down.
              Tell us what matters to you and we’ll take it from there.
            </p>
          </div>
        </Container>
      </section>

      <section className="contact-page__inquiry" aria-label="Contact details and travel inquiry">
        <Container className="contact-page__inquiry-inner">
          <aside className="contact-page__details" aria-labelledby="contact-details-title">
            <p className="section-eyebrow">Viet Orient Travel</p>
            <h2 id="contact-details-title">Good journeys begin with a conversation.</h2>
            <p className="contact-page__details-intro">
              We’re based in Vietnam and plan thoughtful journeys throughout the region. Share a little about your
              plans and our team can help you find a good place to begin.
            </p>
            <dl className="contact-page__channels">
              {contactChannels.map(({ label, value, detail, href, icon: Icon }) => (
                <div className="contact-page__channel" key={label}>
                  <dt>
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    <span>{label}</span>
                  </dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                  {detail && <p>{detail}</p>}
                </div>
              ))}
            </dl>
          </aside>

          <div className="contact-page__form-wrap">
            <div className="contact-page__form-heading">
              <p className="section-eyebrow">Your trip, your way</p>
              <h2>Plan your journey</h2>
              <p>There’s no need to have it all figured out. A few details are enough to get started.</p>
            </div>
            <form className="contact-page__form" onSubmit={handleSubmit}>
              <div className="contact-page__form-grid">
                <label>
                  Your name <span aria-hidden="true">*</span>
                  <input autoComplete="name" name="name" required />
                </label>
                <label>
                  Email address <span aria-hidden="true">*</span>
                  <input autoComplete="email" name="email" required type="email" />
                </label>
                <label className="contact-page__message-field">
                  Your message <span aria-hidden="true">*</span>
                  <textarea name="message" required rows="5" />
                </label>
              </div>
              <div className="contact-page__form-footer">
                <button className="contact-page__submit" type="submit">
                  Send inquiry
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
              <p className="contact-page__form-note" role="status" aria-live="polite">
                {submitted
                  ? 'Thanks for sharing your plans. This form is a preview and is not connected to an inbox yet.'
                  : 'Form delivery will be available once an inbox is connected.'}
              </p>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
