import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import './QuickActions.css';

const WHATSAPP_QUICK_URL = `https://wa.me/914567220450?text=${encodeURIComponent(
  'Hello TamilaNex Constructions, I would like to discuss a construction project.'
)}`;

export const QuickActions: React.FC = () => {
  return (
    <>
      <a
        href={WHATSAPP_QUICK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa-btn"
        aria-label="Chat with TamilaNex Constructions on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span className="floating-wa-label">WhatsApp Us</span>
      </a>

      <div className="mobile-quick-bar" aria-label="Quick contact actions">
        <a href="tel:+914567220450" className="quick-bar-btn is-call">
          <Phone size={18} aria-hidden="true" />
          <span>Call Engineer</span>
        </a>
        <a
          href={WHATSAPP_QUICK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="quick-bar-btn is-wa"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
};
