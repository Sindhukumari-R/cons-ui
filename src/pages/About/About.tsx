import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useCountUp } from '../../utils/scrollAnimation';
import { ABOUT_IMAGE_SRC, ABOUT_METRICS, COMMITMENT_STATS } from './About';
import './About.css';

const AnimatedStat: React.FC<{
  start?: number;
  target: number;
  suffix: string;
  label: string;
  className: string;
}> = ({ start = 0, target, suffix, label, className }) => {
  const { ref, value } = useCountUp(target, 1300, start);

  return (
    <div ref={ref} className={className}>
      <span className="stat-number">
        {value}
        {suffix}
      </span>
      <span className="stat-text">{label}</span>
    </div>
  );
};

export const About: React.FC = () => {
  return (
    <>
      <section id="about" className="section-pad about-section">
        <div className="container about-grid">
          <div className="about-visual-card" data-animate="fade-left">
            <img
              src={ABOUT_IMAGE_SRC}
              alt="TamilaNex civil engineers inspecting construction plans on site"
              className="about-photo"
            />
            <span className="about-pill">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>TamilaNex HQ · Ramanathapuram</span>
            </span>
          </div>

          <div className="about-copy-col" data-animate="fade-right">
            <div className="eyebrow">Company Profile</div>
            <h2 className="section-title">
              Built by engineers who still show up to the site.
            </h2>
            <p className="about-paragraph">
              TamilaNex Constructions started in 2026 with a simple rule: every project gets a
              dedicated civil engineer on site from soil testing to final key handover.
            </p>
            <p className="about-paragraph">
              Instead of juggling twenty sites at once through layers of sub-contractors, we take
              selective capacity across Ramanathapuram district so workmanship, steel grades, and
              curing timelines never get compromised.
            </p>
            <p className="about-paragraph">
              You get weekly photo updates, transparent material bills, and direct access to the
              person supervising your build.
            </p>

            <div className="about-metrics">
              {ABOUT_METRICS.map((item) => (
                <AnimatedStat
                  key={item.label}
                  start={item.start}
                  target={item.target}
                  suffix={item.suffix}
                  label={item.label}
                  className="about-metric-item"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="commitments" className="section-pad commitments-section">
        <div className="container">
          <div className="section-header" data-animate="fade-up">
            <div className="eyebrow">Why TamilaNex</div>
            <h2 className="section-title">What we&apos;re committing to as a modern firm</h2>
            <p className="section-subtitle">
              We focus on verifiable discipline rather than inflated claims — here is what we hold
              ourselves accountable to on every single site.
            </p>
          </div>

          <div className="commitments-grid">
            {COMMITMENT_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="commitment-card"
                data-animate="zoom-in"
                style={{ '--delay': `${idx * 90}ms` } as React.CSSProperties}
              >
                <AnimatedStat
                  start={stat.start}
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                  className="commitment-stat-inner"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
