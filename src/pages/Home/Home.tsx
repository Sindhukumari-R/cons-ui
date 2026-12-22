import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useCountUp } from '../../utils/scrollAnimation';
import { HERO_IMAGE_SRC, HERO_METRICS, HeroMetric } from './Home';
import './Home.css';

interface HomeProps {
  scrollProgress: number;
}

const MetricCounter: React.FC<{ metric: HeroMetric; delayMs: number }> = ({ metric, delayMs }) => {
  const { ref, value } = useCountUp(metric.target, 1300, metric.start ?? 0);

  return (
    <div
      ref={ref}
      className="hero-metric"
      data-animate="fade-up"
      style={{ '--delay': `${delayMs}ms` } as React.CSSProperties}
    >
      <span className="hero-metric-value">
        {value}
        {metric.suffix}
      </span>
      <span className="hero-metric-label">{metric.label}</span>
    </div>
  );
};

export const Home: React.FC<HomeProps> = ({ scrollProgress }) => {
  const parallaxOffset = Math.min(48, scrollProgress * 180);

  return (
    <section id="home" className="hero-section">
      <div className="hero-media">
        <img
          className="hero-image"
          src={HERO_IMAGE_SRC}
          alt=""
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-grid-glow" aria-hidden="true" />
      </div>

      <div
        className="container hero-content"
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
      >
        <div className="hero-main">
          <div className="hero-eyebrow" data-animate="fade-up">
            <Sparkles size={14} aria-hidden="true" />
            <span>NOW BUILDING ACROSS RAMANATHAPURAM</span>
          </div>

          <h1 className="hero-title" data-animate="fade-up" style={{ '--delay': '90ms' } as React.CSSProperties}>
            Construction, done the <span className="hero-highlight">honest</span> way.
          </h1>

          <p className="hero-copy" data-animate="fade-up" style={{ '--delay': '170ms' } as React.CSSProperties}>
            TamilaNex Constructions designs and builds durable homes and commercial spaces across
            Ramanathapuram, Rameshwaram, Kilakarai, and Ervadi — with one dedicated site engineer
            accountable from foundation to handover.
          </p>

          <div className="hero-actions" data-animate="fade-up" style={{ '--delay': '240ms' } as React.CSSProperties}>
            <a href="#contact" className="btn btn-primary">
              <span>Request a Site Visit</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn-glass">
              View Our Work
            </a>
          </div>

          <div className="hero-metrics">
            {HERO_METRICS.map((metric, idx) => (
              <MetricCounter key={metric.label} metric={metric} delayMs={300 + idx * 90} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
