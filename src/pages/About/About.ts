export interface AboutMetric {
  target: number;
  suffix: string;
  label: string;
}

export interface CommitmentStat {
  target: number;
  suffix: string;
  label: string;
}

export const ABOUT_IMAGE_SRC = `${import.meta.env.BASE_URL}images/about-hq.png`;

export const ABOUT_METRICS: AboutMetric[] = [
  { target: 2026, suffix: '', label: 'Founded' },
  { target: 12, suffix: '+', label: 'Team members' },
  { target: 100, suffix: '%', label: 'Owner-supervised sites' },
];

export const COMMITMENT_STATS: CommitmentStat[] = [
  { target: 100, suffix: '%', label: 'Milestone-based billing' },
  { target: 21, suffix: 'd', label: 'Supervised RCC slab curing' },
  { target: 5, suffix: 'yr', label: 'Up to structural warranty' },
  { target: 100, suffix: '%', label: 'Weekly site photo & bill logs' },
];
