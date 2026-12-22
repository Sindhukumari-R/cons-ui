export type ProjectCategory = 'All' | 'Residential' | 'Commercial' | 'Renovation';

export interface ProjectMilestone {
  label: string;
  status: 'done' | 'active' | 'upcoming';
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'All'>;
  stage: string;
  title: string;
  specs: string;
  location: string;
  area: string;
  completion: string;
  progress: number;
  summary: string;
  engineerNote: string;
  image: string;
  alt: string;
  milestones: ProjectMilestone[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Renovation',
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'ramnad-residence',
    category: 'Residential',
    stage: 'In Progress',
    title: 'Ramanathapuram Town Residence',
    specs: '3,000 SQFT · EST. COMPLETION Q1 2027',
    location: 'Ramanathapuram',
    area: '3,000 sqft · G+1 Villa',
    completion: 'Q1 2027',
    progress: 58,
    summary:
      'Contemporary two-story family home designed for cross-ventilation, solar readiness, and Vastu-aligned living spaces.',
    engineerNote:
      'First-floor slab cured for 21 days with daily moisture checks. Electrical conduit routing and internal brickwork underway.',
    image: `${import.meta.env.BASE_URL}images/project-residence.png`,
    alt: 'Contemporary two-story residence in Ramanathapuram',
    milestones: [
      { label: 'Soil Test & Foundation', status: 'done' },
      { label: 'RCC Framing & Slabs', status: 'done' },
      { label: 'Brickwork & Concealed MEP', status: 'active' },
      { label: 'Flooring & Joinery', status: 'upcoming' },
      { label: 'Painting & Key Handover', status: 'upcoming' },
    ],
  },
  {
    id: 'rameshwaram-retail',
    category: 'Commercial',
    stage: 'Foundation Stage',
    title: 'Rameshwaram Retail Block',
    specs: '8,200 SQFT · EST. COMPLETION Q3 2027',
    location: 'Rameshwaram',
    area: '8,200 sqft · G+2 Complex',
    completion: 'Q3 2027',
    progress: 24,
    summary:
      'Salt-resistant coastal commercial complex with wide column spans, dedicated parking bays, and high-visibility retail frontage.',
    engineerNote:
      'Constructed with Sulphate-Resistant Cement (SRC) and epoxy-coated reinforcement bars to prevent coastal corrosion.',
    image: `${import.meta.env.BASE_URL}images/project-retail.png`,
    alt: 'Modern commercial retail complex in Rameshwaram',
    milestones: [
      { label: 'Soil Test & Footing Excavation', status: 'done' },
      { label: 'Anti-Corrosion Plinth Beam', status: 'active' },
      { label: 'Multi-Floor RCC Structure', status: 'upcoming' },
      { label: 'Facade Glazing & Services', status: 'upcoming' },
      { label: 'Occupancy & Handover', status: 'upcoming' },
    ],
  },
  {
    id: 'kilakarai-rowhouse',
    category: 'Renovation',
    stage: 'Finishing Stage',
    title: 'Kilakarai Row House',
    specs: '1,750 SQFT · EST. COMPLETION DEC 2026',
    location: 'Kilakarai',
    area: '1,750 sqft · Full Remodel',
    completion: 'Dec 2026',
    progress: 86,
    summary:
      'Complete structural refresh of a coastal row house featuring damp-proof wall treatment, modular kitchen shell, and modern facade louvers.',
    engineerNote:
      'Two-coat elastomeric exterior waterproofing completed; final interior lighting fixtures and kitchen counter polish scheduled.',
    image: `${import.meta.env.BASE_URL}images/project-rowhouse.png`,
    alt: 'Renovated coastal row house in Kilakarai',
    milestones: [
      { label: 'Structural Audit & Retrofitting', status: 'done' },
      { label: 'Waterproofing & Re-plaster', status: 'done' },
      { label: 'Flooring & Modular Kitchen', status: 'done' },
      { label: 'Final Paint & Lighting', status: 'active' },
      { label: 'Snag Check & Handover', status: 'upcoming' },
    ],
  },
];
