import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import './NewsletterSection.css';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }

    setError('');
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section id="newsletter" className="section section--surface newsletter-section">
      <div className="container">
        <div className="newsletter-box">
          <div className="newsletter-box__icon" aria-hidden="true">
            <Mail size={20} strokeWidth={1.5} />
          </div>

          <span className="eyebrow">The Journal Dispatch</span>
          <h2 className="heading-editorial newsletter-box__title">
            Curated Destinations, Delivered Quietly
          </h2>
          <p className="newsletter-box__desc">
            Subscribe to receive seasonal destination notes, architectural stays, and
            thoughtful travel itineraries—once a week, never cluttered.
          </p>

          {subscribedEmail ? (
            <div className="newsletter-success" role="status" aria-live="polite">
              <CheckCircle2 size={20} strokeWidth={1.7} aria-hidden="true" />
              <div className="newsletter-success__copy">
                <strong>Subscription Confirmed</strong>
                <span>
                  Thank you! We&apos;ve added <em>{subscribedEmail}</em> to our weekly
                  travel journal.
                </span>
              </div>
              <button
                type="button"
                className="newsletter-success__reset"
                onClick={() => setSubscribedEmail('')}
              >
                Use another email
              </button>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <div className="newsletter-form__row">
                <input
                  type="email"
                  className={`newsletter-form__input ${error ? 'has-error' : ''}`}
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  aria-label="Email address for travel newsletter"
                  aria-invalid={Boolean(error)}
                />
                <button type="submit" className="btn btn--primary newsletter-form__btn">
                  <span>Subscribe</span>
                  <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
              {error && (
                <p className="newsletter-form__error" role="alert">
                  {error}
                </p>
              )}
              <p className="newsletter-form__privacy">
                Zero spam. Unsubscribe at any time with a single click.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
