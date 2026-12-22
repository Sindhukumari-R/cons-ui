import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  POPUP_DELAY_MS,
  POPUP_IMAGE_SRC,
  PopupFormState,
  buildPopupWhatsAppHref,
  validatePopupForm,
} from './EnquiryPopup';
import './EnquiryPopup.css';

export const EnquiryPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<PopupFormState>({
    name: '',
    phone: '',
    email: '',
    location: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validatePopupForm(form);
    if (validationError) {
      setErrorMsg(validationError);
      setSubmitted(false);
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
      onClick={handleClose}
    >
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="popup-close"
          aria-label="Close consultation popup"
          onClick={handleClose}
        >
          <X size={18} strokeWidth={2.2} />
        </button>

        <div className="popup-media">
          <img
            src={POPUP_IMAGE_SRC}
            alt="Modern residential home built by TamilaNex Constructions"
            className="popup-image"
          />
        </div>

        <form className="popup-form" onSubmit={handleSubmit} noValidate>
          <div className="popup-header">
            <h2 id="enquiry-popup-title" className="popup-title">
              Get a Free Consultation
            </h2>
            <p className="popup-subtitle">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>
          </div>

          <div className="popup-field">
            <label htmlFor="popup-name" className="popup-label">
              Name
            </label>
            <input
              id="popup-name"
              type="text"
              className="popup-input"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="popup-field">
            <label htmlFor="popup-phone" className="popup-label">
              Phone
            </label>
            <input
              id="popup-phone"
              type="tel"
              className="popup-input"
              placeholder="Your phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>

          <div className="popup-field">
            <label htmlFor="popup-email" className="popup-label">
              Email
            </label>
            <input
              id="popup-email"
              type="email"
              className="popup-input"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="popup-field">
            <label htmlFor="popup-location" className="popup-label">
              Location
            </label>
            <input
              id="popup-location"
              type="text"
              className="popup-input"
              placeholder="Your location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
            />
          </div>

          {errorMsg && (
            <p className="form-feedback is-error" role="alert">
              {errorMsg}
            </p>
          )}

          {submitted && (
            <div className="popup-success-box" role="status">
              <div className="popup-success-row">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>Thank you! Our engineer will reach out shortly.</span>
              </div>
              <a
                href={buildPopupWhatsAppHref(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="popup-wa-link"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Also send on WhatsApp</span>
              </a>
            </div>
          )}

          <button type="submit" className="popup-submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};
