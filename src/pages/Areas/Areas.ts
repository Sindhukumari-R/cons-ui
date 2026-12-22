export interface ServiceArea {
  id: string;
  town: string;
  role: string;
  note: string;
  activeSites: number;
}

export interface CoastalStandard {
  id: string;
  icon: 'shield' | 'droplets' | 'wind';
  title: string;
  description: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'ramanathapuram',
    town: 'Ramanathapuram',
    role: 'Headquarters',
    note: 'Central engineering office, soil & structural desk, active town sites.',
    activeSites: 3,
  },
  {
    id: 'rameshwaram',
    town: 'Rameshwaram',
    role: 'Coastal Builds',
    note: 'Salt-resistant concrete mixes and commercial hospitality blocks.',
    activeSites: 2,
  },
  {
    id: 'kilakarai',
    town: 'Kilakarai',
    role: 'Homes & Renovations',
    note: 'Modern coastal row houses, structural upgrades, and interiors.',
    activeSites: 2,
  },
  {
    id: 'ervadi',
    town: 'Ervadi',
    role: 'Residential Plots',
    note: 'Turnkey family villas, boundary planning, and on-time delivery.',
    activeSites: 1,
  },
];

export const COASTAL_STANDARDS: CoastalStandard[] = [
  {
    id: 'corrosion',
    icon: 'shield',
    title: 'Corrosion-Resistant Steel',
    description:
      'Fe-550D / CRS TMT reinforcement with extra clear concrete cover to stop sea-air rusting.',
  },
  {
    id: 'waterproofing',
    icon: 'droplets',
    title: 'Anti-Damp Salt Shielding',
    description:
      'Sulphate-resistant cement blends and elastomeric terrace & exterior coats against salinity.',
  },
  {
    id: 'thermal',
    icon: 'wind',
    title: 'Coastal Wind & Heat Design',
    description:
      'Cross-ventilated layouts, anchored parapet walls, and cool-roof treatments built for local summers.',
  },
];
