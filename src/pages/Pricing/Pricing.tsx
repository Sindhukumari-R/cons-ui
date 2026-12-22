import React from 'react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import { PRICING_TIERS } from './Pricing';
import './Pricing.css';

interface PricingProps {
  selectedPlan: string;
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ selectedPlan, onSelectPlan }) => {
  return (
    <section id="pricing" className="section-pad pricing-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Pricing &amp; Estimator</div>
          <h2 className="section-title">Straightforward pricing per sqft</h2>
          <p className="section-subtitle">
            Choose a turnkey package below, then use our cost calculator to preview your total
            budget and compare coastal material specifications.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier, idx) => {
            const isSelected = selectedPlan === tier.name;
            return (
              <article
                key={tier.id}
                className={`pricing-card ${tier.featured ? 'is-featured' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
                data-animate="fade-up"
                style={{ '--delay': `${idx * 100}ms` } as React.CSSProperties}
              >
                {tier.badge && <span className="pricing-badge">{tier.badge}</span>}
                <p className="pricing-tagline">{tier.tagline}</p>
                <h3 className="pricing-name">{tier.name}</h3>

                <div className="pricing-price-row">
                  <span className="pricing-price">{tier.pricePerSqft}</span>
                  <span className="pricing-unit">/ sqft</span>
                </div>

                <ul className="pricing-features">
                  {tier.features.map((feat) => (
                    <li key={feat} className="pricing-feature-item">
                      <Check size={16} className="pricing-check" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn pricing-cta ${tier.featured ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => onSelectPlan(tier.name)}
                >
                  {isSelected ? 'Selected Package' : 'Select Package'}
                </button>
              </article>
            );
          })}
        </div>

        <div className="estimator-redirect-card" data-animate="fade-up">
          <div className="estimator-redirect-copy">
            <span className="estimator-redirect-icon" aria-hidden="true">
              <Calculator size={22} />
            </span>
            <div>
              <h3 className="estimator-redirect-title">
                Instant Cost Calculator &amp; Material Comparison
              </h3>
              <p className="estimator-redirect-sub">
                Calculate floor-wise build estimates, view the stage-wise payment schedule, and
                compare coastal-grade material specifications.
              </p>
            </div>
          </div>

          <a href="#/estimator" className="btn btn-primary estimator-redirect-btn">
            <span>Open Cost Estimator</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
