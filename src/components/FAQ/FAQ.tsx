import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from './FAQ';
import './FAQ.css';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section-pad faq-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Common Questions</div>
          <h2 className="section-title">Clear answers before you break ground</h2>
          <p className="section-subtitle">
            Everything homeowners ask us about approvals, billing stages, and coastal durability.
          </p>
        </div>

        <div className="faq-list" data-animate="fade-up">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-question">{item.question}</span>
                  <ChevronDown size={19} className="faq-chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="faq-panel">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
