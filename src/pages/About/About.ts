export interface AboutMetric {
  start?: number;
  target: number;
  suffix: string;
  label: string;
}

export interface CommitmentStat {
  start?: number;
  target: number;
  suffix: string;
  label: string;
}

export const ABOUT_IMAGE_SRC = `${import.meta.env.BASE_URL}images/about-hq.png`;

export const ABOUT_METRICS: AboutMetric[] = [
  { start: 2020, target: 2026, suffix: '', label: 'Founded' },
  { start: 1, target: 12, suffix: '+', label: 'Team members' },
  { start: 1, target: 100, suffix: '%', label: 'Owner-supervised sites' },
];

export const COMMITMENT_STATS: CommitmentStat[] = [
  { start: 1, target: 100, suffix: '%', label: 'Milestone-based billing' },
  { start: 1, target: 21, suffix: ' days', label: 'Supervised RCC slab curing' },
  { start: 1, target: 5, suffix: 'yrs', label: 'Max structural warranty' },
  { start: 1, target: 100, suffix: '%', label: 'Weekly site photo & bill logs' },
];
