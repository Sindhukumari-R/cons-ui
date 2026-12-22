import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  ContactFormState,
  PACKAGE_OPTIONS,
  buildWhatsAppHref,
  mapPlanToOption,
  validateContactForm,
} from './Contact';
import './Contact.css';

interface ContactProps {
  selectedPlan: string;
  prefilledDetails?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedPlan, prefilledDetails }) => {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    phone: '',
    packageName: mapPlanToOption(selectedPlan),
    details: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({
        ...prev,
        packageName: mapPlanToOption(selectedPlan),
      }));
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (prefilledDetails) {
      setForm((prev) => ({
        ...prev,
        details: prefilledDetails,
      }));
      setSubmitted(false);
    }
  }, [prefilledDetails]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateContactForm(form);
    if (validationError) {
      setErrorMsg(validationError);
      setSubmitted(false);
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
    setForm((prev) => ({
      fullName: '',
      phone: '',
      packageName: prev.packageName,
      details: '',
    }));
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="container contact-grid">
        <div className="contact-info-col" data-animate="fade-left">
          <div className="eyebrow">Contact Us</div>
          <h2 className="section-title">Ready to break ground?</h2>
          <p className="contact-lead">
            Tell us about your plot or renovation plans. A TamilaNex site engineer will review
            your requirements and reach out within 24 hours.
          </p>

          <div className="contact-details-list">
            <a href="tel:+914567220450" className="contact-detail-item">
              <span className="contact-detail-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <div>
                <span className="detail-label">Call Engineer Desk</span>
                <span className="detail-value">+91 4567 220 450</span>
              </div>
            </a>

            <a href="mailto:hello@tamilanex.in" className="contact-detail-item">
              <span className="contact-detail-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <div>
                <span className="detail-label">Email</span>
                <span className="detail-value">hello@tamilanex.in</span>
              </div>
            </a>

            <div className="contact-detail-item">
              <span className="contact-detail-icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <div>
                <span className="detail-label">Headquarters</span>
                <span className="detail-value">TamilaNex Constructions, Ramanathapuram, TN</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit} noValidate data-animate="fade-right">
          {prefilledDetails && (
            <p className="form-prefill-chip">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>Selected project / calculator estimate attached below</span>
            </p>
          )}
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Full name *
            </label>
            <input
              id="fullName"
              type="text"
              className="form-input"
              placeholder="Karthik Subramanian"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone number *
            </label>
            <input
              id="phone"
              type="tel"
              className="form-input"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="packageName" className="form-label">
              Preferred package
            </label>
            <select
              id="packageName"
              className="form-input"
              value={form.packageName}
              onChange={(e) => setForm({ ...form, packageName: e.target.value })}
            >
              {PACKAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="details" className="form-label">
              Project details
            </label>
            <textarea
              id="details"
              rows={3}
              className="form-input form-textarea"
              placeholder="Plot size, town, floors planned, or renovation scope..."
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
            />
          </div>

          {errorMsg && (
            <p className="form-feedback is-error" role="alert">
              {errorMsg}
            </p>
          )}

          {submitted && (
            <div className="form-feedback is-success" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>
                Request noted — for instant confirmation, tap <strong>WhatsApp Quote</strong> to send
                your details directly to our engineer desk.
              </span>
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary form-submit-btn">
              Request a Callback
            </button>
            <a
              href={buildWhatsAppHref(form)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline whatsapp-btn"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  );
};
