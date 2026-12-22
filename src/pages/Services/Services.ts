export type ServiceIconKey = 'architecture' | 'civil' | 'interior' | 'renovation';

export interface ServiceItem {
  id: string;
  icon: ServiceIconKey;
  title: string;
  description: string;
  tag: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'architecture',
    icon: 'architecture',
    title: 'Architecture & Design',
    description:
      'Vastu-aligned floor plans, 3D elevation renders, structural drawings, and municipality approval support.',
    tag: '2D Plans & 3D Elevations',
  },
  {
    id: 'civil',
    icon: 'civil',
    title: 'Civil Construction',
    description:
      'Turnkey RCC framed structures with tested steel, branded cement, curing supervision, and milestone billing.',
    tag: 'Turnkey Structural Build',
  },
  {
    id: 'interior',
    icon: 'interior',
    title: 'Interior Fit-Out',
    description:
      'Modular kitchens, wardrobes, false ceilings, lighting layouts, and weatherproof exterior finishes.',
    tag: 'Custom Millwork & Lighting',
  },
  {
    id: 'renovation',
    icon: 'renovation',
    title: 'Renovation & Remodeling',
    description:
      'Structural strengthening, floor additions, waterproofing, and modern facade upgrades for existing homes.',
    tag: 'Modernize Existing Spaces',
  },
];
