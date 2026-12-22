import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import './QuickActions.css';

const WHATSAPP_QUICK_URL = `https://wa.me/914567220450?text=${encodeURIComponent(
  'Hello TamilaNex Constructions, I would like to discuss a construction project.'
)}`;

export const QuickActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="floating-actions">
        <button
          type="button"
          className={`scroll-top-btn ${showTop ? 'is-visible' : ''}`}
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>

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
      </div>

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
