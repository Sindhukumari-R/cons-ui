export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'approvals',
    question: 'Do you handle municipality plan approvals and Vastu layouts?',
    answer:
      'Yes. Our Architecture & Design team prepares Vastu-aligned 2D floor plans, structural drawings, and coordinates DTCP / local municipality approval documentation across Ramanathapuram district.',
  },
  {
    id: 'payment-schedule',
    question: 'How does milestone-based billing work?',
    answer:
      'You never pay large lump sums upfront. Payments are split into five transparent stages — Foundation (20%), RCC Structure (30%), Brickwork & Plaster (20%), Flooring & MEP (20%), and Painting & Handover (10%) — billed only after site inspection.',
  },
  {
    id: 'coastal-durability',
    question: 'How do you protect homes from Rameshwaram and Kilakarai sea salt?',
    answer:
      'On coastal plots we recommend Fe-550D / corrosion-resistant steel, extra clear concrete cover, sulphate-resistant cement blends, and elastomeric anti-damp exterior coats to prevent plaster flaking and rebar rust.',
  },
  {
    id: 'bank-loan',
    question: 'Can you provide BOQ and stage estimates for home construction loans?',
    answer:
      'Yes. Once the floor plan is finalized, we prepare a detailed Bill of Quantities (BOQ), engineer valuation letter, and stage completion certificates required by major public and private banks.',
  },
  {
    id: 'tracking',
    question: 'I live out of town or abroad — how can I monitor progress?',
    answer:
      'Every TamilaNex site shares weekly dated photo logs, steel/cement delivery bills, and curing status directly on WhatsApp with your assigned site engineer available on call.',
  },
];
