export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Company',
    links: [
      { label: 'About TamilaNex', href: '#about' },
      { label: 'Commitments', href: '#commitments' },
      { label: 'Areas We Serve', href: '#areas' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Architecture & Design', href: '#services' },
      { label: 'Civil Construction', href: '#services' },
      { label: 'Interior Fit-Out', href: '#services' },
      { label: 'Renovation & Remodeling', href: '#services' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: '+91 4567 220 450', href: 'tel:+914567220450' },
      { label: 'hello@tamilanex.in', href: 'mailto:hello@tamilanex.in' },
      { label: 'Ramanathapuram, Tamil Nadu', href: '#areas' },
    ],
  },
];

export const FOOTER_SERVICE_TOWNS = 'Ramanathapuram · Rameshwaram · Kilakarai · Ervadi';
