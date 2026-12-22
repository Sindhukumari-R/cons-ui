import React, { useMemo, useState } from 'react';
import { Calculator, Check, ChevronDown, ChevronUp, MessageCircle, ArrowDownRight } from 'lucide-react';
import {
  COMPARISON_ROWS,
  EstimatePayload,
  FLOOR_OPTIONS,
  MILESTONE_SPLITS,
  PRICING_TIERS,
  buildEstimateSummary,
  buildEstimateWhatsAppHref,
  formatINR,
} from './Pricing';
import './Pricing.css';

interface PricingProps {
  selectedPlan: string;
  onSelectPlan: (planName: string) => void;
  onApplyEstimate: (estimate: EstimatePayload) => void;
}

export const Pricing: React.FC<PricingProps> = ({
  selectedPlan,
  onSelectPlan,
  onApplyEstimate,
}) => {
  const [sqftPerFloor, setSqftPerFloor] = useState<number>(1200);
  const [floors, setFloors] = useState<number>(2);
  const [showCompare, setShowCompare] = useState<boolean>(false);

  const activeTier = useMemo(
    () => PRICING_TIERS.find((t) => t.name === selectedPlan) ?? PRICING_TIERS[1],
    [selectedPlan]
  );

  const estimate = useMemo(
    () => buildEstimateSummary(activeTier, sqftPerFloor, floors),
    [activeTier, sqftPerFloor, floors]
  );

  const handleSqftInput = (value: string) => {
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed)) {
      setSqftPerFloor(500);
      return;
    }
    setSqftPerFloor(Math.max(400, Math.min(10000, parsed)));
  };

  return (
    <section id="pricing" className="section-pad pricing-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Pricing &amp; Estimator</div>
          <h2 className="section-title">Straightforward pricing per sqft</h2>
          <p className="section-subtitle">
            Select a package to preview your instant construction estimate and milestone payment plan.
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
                  {isSelected ? 'Selected in Estimator' : 'Select Package'}
                </button>
              </article>
            );
          })}
        </div>

        <div className="calculator-card" data-animate="fade-up">
          <div className="calculator-inputs">
            <div className="calculator-heading">
              <span className="calc-icon-badge" aria-hidden="true">
                <Calculator size={18} />
              </span>
              <div>
                <h3 className="calc-title">Instant Cost Calculator</h3>
                <p className="calc-subtitle">
                  Estimate your build budget before requesting a site survey.
                </p>
              </div>
            </div>

            <div className="calc-field">
              <div className="calc-label-row">
                <label htmlFor="calc-sqft-input" className="calc-label">
                  Built-up area per floor (sqft)
                </label>
                <div className="calc-num-wrap">
                  <input
                    id="calc-sqft-input"
                    type="number"
                    min={400}
                    max={10000}
                    step={50}
                    value={sqftPerFloor}
                    onChange={(e) => handleSqftInput(e.target.value)}
                    className="calc-num-input"
                  />
                  <span className="calc-num-suffix">sqft</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Built-up area per floor slider"
                min={500}
                max={5000}
                step={50}
                value={Math.min(5000, Math.max(500, sqftPerFloor))}
                onChange={(e) => setSqftPerFloor(Number(e.target.value))}
                className="calc-range"
              />
              <div className="calc-range-marks" aria-hidden="true">
                <span>500 sqft</span>
                <span>2,500 sqft</span>
                <span>5,000+ sqft</span>
              </div>
            </div>

            <div className="calc-field">
              <span className="calc-label">Number of floors</span>
              <div className="calc-pill-group" role="group" aria-label="Select number of floors">
                {FLOOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`calc-pill ${floors === opt.floors ? 'is-active' : ''}`}
                    onClick={() => setFloors(opt.floors)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-field">
              <span className="calc-label">Construction package</span>
              <div className="calc-pill-group" role="group" aria-label="Select package">
                {PRICING_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    className={`calc-pill ${activeTier.id === tier.id ? 'is-active' : ''}`}
                    onClick={() => onSelectPlan(tier.name)}
                  >
                    {tier.name.replace(' Build', '')} · {tier.pricePerSqft}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="calculator-output">
            <div className="calc-total-box">
              <span className="calc-total-label">Estimated Turnkey Budget</span>
              <div className="calc-total-value">{formatINR(estimate.estimatedTotal)}</div>
              <div className="calc-total-meta">
                <span>{estimate.totalSqft.toLocaleString('en-IN')} total sqft</span>
                <span aria-hidden="true">·</span>
                <span>{activeTier.name} ({activeTier.pricePerSqft}/sqft)</span>
              </div>
            </div>

            <div className="calc-milestones">
              <p className="calc-milestones-title">Stage-wise payment schedule</p>
              <ul className="calc-milestone-list">
                {MILESTONE_SPLITS.map((stage) => {
                  const stageAmount = (estimate.estimatedTotal * stage.percent) / 100;
                  return (
                    <li key={stage.label} className="calc-milestone-item">
                      <div className="milestone-row-top">
                        <span className="milestone-label">
                          {stage.label} <span className="milestone-pct">({stage.percent}%)</span>
                        </span>
                        <span className="milestone-amount">{formatINR(stageAmount)}</span>
                      </div>
                      <div className="milestone-bar-track" aria-hidden="true">
                        <div
                          className="milestone-bar-fill"
                          style={{ width: `${stage.percent}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="calc-actions">
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={() => onApplyEstimate(estimate)}
              >
                <span>Lock This Estimate</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a
                href={buildEstimateWhatsAppHref(estimate)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="compare-wrap" data-animate="fade-up">
          <button
            type="button"
            className="compare-toggle-btn"
            aria-expanded={showCompare}
            aria-controls="spec-comparison-table"
            onClick={() => setShowCompare((prev) => !prev)}
          >
            <span>Compare material &amp; coastal specifications</span>
            {showCompare ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showCompare && (
            <div id="spec-comparison-table" className="compare-table-shell">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Specification</th>
                    <th>Basic (₹1,550)</th>
                    <th className="is-featured-col">Standard (₹2,050)</th>
                    <th>Premium (₹2,750)</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td className="spec-category">{row.category}</td>
                      <td>{row.basic}</td>
                      <td className="is-featured-col">{row.standard}</td>
                      <td>{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="pricing-footnote" data-animate="fade-up">
          * Indicative estimate for Ramanathapuram district. Compound wall, borewell, soil test &amp;
          government approvals are quoted separately after site survey.
        </p>
      </div>
    </section>
  );
};
