import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import { STUDIO_OFFICES } from '../data/travelData';
import './ContactPage.css';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedName, setSubmittedName] = useState('');

  const validate = (values: ContactFormState): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject for your inquiry.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedName(form.name.trim());
    setForm(INITIAL_FORM);
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">Get In Touch</span>
            <h1 className="heading-editorial page-hero__title">
              Contact Our Travel Studios
            </h1>
            <p className="page-hero__desc">
              Have a destination question, editorial inquiry, or photography collaboration
              in mind? Send our regional researchers a note below.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="contact-layout">
            {/* Contact Form */}
            <div className="contact-form-panel">
              <span className="eyebrow">Direct Inquiry</span>
              <h2 className="heading-editorial contact-panel__title">
                Send Us A Message
              </h2>

              {submittedName ? (
                <div className="contact-success" role="status" aria-live="polite">
                  <CheckCircle2 size={24} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="heading-editorial contact-success__title">
                    Message Received, {submittedName}
                  </h3>
                  <p className="contact-success__desc">
                    Thank you for reaching out to MERIDIAN. Our studio team typically
                    responds within one business day.
                  </p>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => setSubmittedName('')}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form__row">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-input ${errors.name ? 'has-error' : ''}`}
                        placeholder="Elena Vance"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <span className="form-error" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-input ${errors.email ? 'has-error' : ''}`}
                        placeholder="elena@example.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <span className="form-error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-subject" className="form-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      className={`form-input ${errors.subject ? 'has-error' : ''}`}
                      placeholder="Destination question or collaboration"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                    />
                    {errors.subject && (
                      <span className="form-error" role="alert">
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                      placeholder="Share what destinations or travel themes you would like to explore..."
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <span className="form-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn--primary">
                    <span>Send Message</span>
                    <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <aside className="contact-info-panel" aria-label="Studio contact details">
              <div className="contact-info-card">
                <span className="eyebrow">Studio Channels</span>
                <h2 className="heading-editorial contact-panel__title">
                  Contact Information
                </h2>

                <div className="contact-channels">
                  <div className="contact-channel">
                    <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="contact-channel__label">Email</span>
                      <a
                        href="mailto:hello@meridiantravel.com"
                        className="contact-channel__value"
                      >
                        hello@meridiantravel.com
                      </a>
                    </div>
                  </div>

                  <div className="contact-channel">
                    <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="contact-channel__label">Telephone</span>
                      <span className="contact-channel__value">+41 44 580 24 10</span>
                    </div>
                  </div>

                  <div className="contact-channel">
                    <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="contact-channel__label">Headquarters</span>
                      <span className="contact-channel__value">
                        Talstrasse 82, 8001 Zurich
                      </span>
                    </div>
                  </div>
                </div>

                <div className="contact-socials-block">
                  <span className="contact-channel__label">Follow Our Journal</span>
                  <div className="contact-socials">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-btn"
                      aria-label="Instagram"
                    >
                      <InstagramIcon />
                    </a>
                    <a
                      href="https://meridiantravel.example.com"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-btn"
                      aria-label="Global Journal"
                    >
                      <Globe size={17} strokeWidth={1.6} />
                    </a>
                    <Link
                      to="/gallery"
                      className="contact-social-btn"
                      aria-label="Photography Gallery"
                    >
                      <Share2 size={17} strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="contact-studios-card">
                <span className="eyebrow">Regional Desks</span>
                <div className="contact-studios-list">
                  {STUDIO_OFFICES.map((office) => (
                    <div key={office.city} className="contact-studio">
                      <strong className="heading-editorial contact-studio__city">
                        {office.city}
                      </strong>
                      <p className="contact-studio__addr">{office.address}</p>
                      <span className="contact-studio__hours">{office.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
