export interface HeroMetric {
  start?: number;
  target: number;
  suffix: string;
  label: string;
}

export const HERO_VIDEO_SRC = `${import.meta.env.BASE_URL}videos/hero-construction.mp4`;
export const HERO_POSTER_SRC = `${import.meta.env.BASE_URL}images/hero-base.png`;

export const HERO_METRICS: HeroMetric[] = [
  { start: 1, target: 4, suffix: '', label: 'Towns served' },
  { start: 1, target: 12, suffix: '+', label: 'Engineers & tradespeople' },
  { start: 1, target: 24, suffix: 'hrs', label: 'Quote turnaround' },
];
