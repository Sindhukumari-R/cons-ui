import React from 'react';
import { Droplets, MapPin, Shield, Waves, Wind } from 'lucide-react';
import { COASTAL_STANDARDS, CoastalStandard, SERVICE_AREAS } from './Areas';
import './Areas.css';

const renderStandardIcon = (icon: CoastalStandard['icon']) => {
  switch (icon) {
    case 'shield':
      return <Shield size={20} />;
    case 'droplets':
      return <Droplets size={20} />;
    case 'wind':
      return <Wind size={20} />;
  }
};

export const Areas: React.FC = () => {
  return (
    <section id="areas" className="section-pad areas-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <div className="eyebrow">Areas We Serve</div>
          <h2 className="section-title">Building across Ramanathapuram district</h2>
          <p className="section-subtitle">
            Dedicated local supervision and material specs tailored for Tamil Nadu&apos;s coastal belt.
          </p>
        </div>

        <div className="areas-grid">
          {SERVICE_AREAS.map((area, idx) => (
            <article
              key={area.id}
              className="area-card"
              data-animate="zoom-in"
              style={{ '--delay': `${idx * 85}ms` } as React.CSSProperties}
            >
              <div className="area-top-row">
                <div className="area-icon-wrap" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <span className="area-count-pill">
                  {area.activeSites} active {area.activeSites === 1 ? 'site' : 'sites'}
                </span>
              </div>
              <span className="area-role">{area.role}</span>
              <h3 className="area-town">{area.town}</h3>
              <p className="area-note">{area.note}</p>
            </article>
          ))}
        </div>

        <div className="coastal-strip" data-animate="fade-up">
          <div className="coastal-strip-head">
            <span className="coastal-eyebrow">
              <Waves size={15} aria-hidden="true" />
              Built for Coastal Climate
            </span>
            <h3 className="coastal-title">
              Why homes near the coast need different engineering
            </h3>
          </div>

          <div className="coastal-grid">
            {COASTAL_STANDARDS.map((item) => (
              <div key={item.id} className="coastal-item">
                <div className="coastal-icon" aria-hidden="true">
                  {renderStandardIcon(item.icon)}
                </div>
                <div>
                  <h4 className="coastal-item-title">{item.title}</h4>
                  <p className="coastal-item-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
