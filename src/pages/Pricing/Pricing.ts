export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  rate: number;
  pricePerSqft: string;
  featured: boolean;
  badge?: string;
  features: string[];
}

export interface FloorOption {
  id: string;
  label: string;
  floors: number;
}

export interface MilestoneSplit {
  label: string;
  percent: number;
}

export interface ComparisonRow {
  category: string;
  basic: string;
  standard: string;
  premium: string;
}

export interface EstimatePayload {
  planName: string;
  plotSqft: number;
  floors: number;
  totalSqft: number;
  estimatedTotal: number;
  summary: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic Build',
    tagline: 'Essential',
    rate: 1550,
    pricePerSqft: '₹1,550',
    featured: false,
    features: [
      'RCC framed structure with tested steel',
      'Standard ceramic & vitrified tile flooring',
      'Concealed wiring & standard plumbing',
      '1-year structural warranty',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Build',
    tagline: 'Balanced',
    rate: 2050,
    pricePerSqft: '₹2,050',
    featured: true,
    badge: 'MOST CHOSEN',
    features: [
      'Everything in Basic Build',
      'Branded vitrified flooring & false ceiling',
      'Modular kitchen shell & premium fittings',
      '3-year structural warranty',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Build',
    tagline: 'Elevated',
    rate: 2750,
    pricePerSqft: '₹2,750',
    featured: false,
    features: [
      'Everything in Standard Build',
      'Custom architectural 3D elevation',
      'Imported tiles, teak wood & designer fixtures',
      '5-year structural warranty',
    ],
  },
];

export const FLOOR_OPTIONS: FloorOption[] = [
  { id: 'g', label: 'Ground Only', floors: 1 },
  { id: 'g1', label: 'G + 1', floors: 2 },
  { id: 'g2', label: 'G + 2', floors: 3 },
  { id: 'g3', label: 'G + 3', floors: 4 },
];

export const MILESTONE_SPLITS: MilestoneSplit[] = [
  { label: 'Foundation & Plinth', percent: 20 },
  { label: 'RCC Structure & Slab', percent: 30 },
  { label: 'Brickwork & Plaster', percent: 20 },
  { label: 'Flooring, MEP & Tiles', percent: 20 },
  { label: 'Painting & Handover', percent: 10 },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Steel & Cement',
    basic: 'ISI Fe-500 TMT · Standard PPC',
    standard: 'Fe-550D TMT · Coastal-grade PPC/SRC',
    premium: 'Fe-550D CRS Steel · Premium SRC blend',
  },
  {
    category: 'Flooring & Tiles',
    basic: 'Ceramic / vitrified up to ₹55/sqft',
    standard: 'Branded vitrified up to ₹90/sqft',
    premium: 'Large-format porcelain / granite ₹160+/sqft',
  },
  {
    category: 'Doors & Windows',
    basic: 'Sal frame · Flush doors · UPVC basic',
    standard: 'Teak main door · Engineered UPVC',
    premium: 'Burma teak frames · Thermal acoustic UPVC',
  },
  {
    category: 'Coastal Waterproofing',
    basic: 'Sump & terrace single coat',
    standard: 'Anti-damp exterior + 2-coat terrace',
    premium: 'Full-envelope membrane + salt-shield primer',
  },
  {
    category: 'Design & Approvals',
    basic: '2D Vastu floor plan',
    standard: '2D plan + 3D front elevation',
    premium: 'Full 3D walkthrough + municipality pack',
  },
  {
    category: 'Structural Warranty',
    basic: '1 year',
    standard: '3 years',
    premium: '5 years + annual moisture check',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function buildEstimateSummary(
  tier: PricingTier,
  plotSqft: number,
  floors: number
): EstimatePayload {
  const totalSqft = plotSqft * floors;
  const estimatedTotal = totalSqft * tier.rate;
  const floorLabel = floors === 1 ? 'Ground floor' : `G+${floors - 1} (${floors} floors)`;
  const summary = `Estimate from calculator: ${tier.name} (${tier.pricePerSqft}/sqft) · ${plotSqft.toLocaleString('en-IN')} sqft × ${floorLabel} = ${totalSqft.toLocaleString('en-IN')} total sqft · Approx. ${formatINR(estimatedTotal)}`;

  return {
    planName: tier.name,
    plotSqft,
    floors,
    totalSqft,
    estimatedTotal,
    summary,
  };
}

export function buildEstimateWhatsAppHref(estimate: EstimatePayload): string {
  const lines = [
    'Hello TamilaNex Constructions,',
    'I tried your website cost calculator:',
    `Package: ${estimate.planName}`,
    `Built-up Area: ${estimate.plotSqft.toLocaleString('en-IN')} sqft per floor (${estimate.floors} floor${estimate.floors > 1 ? 's' : ''})`,
    `Total Area: ${estimate.totalSqft.toLocaleString('en-IN')} sqft`,
    `Estimated Budget: ${formatINR(estimate.estimatedTotal)}`,
    'Please share a site-verified quote.',
  ];
  return `https://wa.me/914567220450?text=${encodeURIComponent(lines.join('\n'))}`;
}
