export type Project = {
  title: string
  summary: string
  role: string
  year: string
  tags: string[]
  image: string
  imageAlt: string
  href: string
}

export const projects: Project[] = [
  {
    title: 'Tidewater',
    summary:
      'A coastal forecasting dashboard that turns tide, swell, and wind data into a single readable timeline for harbor crews.',
    role: 'Design & front-end',
    year: '2026',
    tags: ['Data viz', 'Next.js', 'Design system'],
    image: '/projects/tidewater.png',
    imageAlt: 'Tidewater forecasting dashboard displayed on a laptop',
    href: '#',
  },
  {
    title: 'Ledger Mobile',
    summary:
      'Rebuilt the core money-movement flows for a neobank, cutting transfer completion time by a third.',
    role: 'Lead product designer',
    year: '2025',
    tags: ['iOS', 'Android', 'Fintech'],
    image: '/projects/ledger.png',
    imageAlt: 'Ledger banking app shown on two smartphones',
    href: '#',
  },
  {
    title: 'Fieldnotes',
    summary:
      'An open-source design system and documentation site used by four product teams and 60+ contributors.',
    role: 'Design engineer',
    year: '2024',
    tags: ['React', 'Tokens', 'Docs'],
    image: '/projects/fieldnotes.png',
    imageAlt: 'Fieldnotes design system documentation on a desktop monitor',
    href: '#',
  },
  {
    title: 'Transit Line',
    summary:
      'Wayfinding for a regional rail network: live platform changes, accessible routes, and offline maps.',
    role: 'Product design',
    year: '2023',
    tags: ['Maps', 'Accessibility', 'Tablet'],
    image: '/projects/transit.png',
    imageAlt: 'Transit Line wayfinding app on a tablet in a train station',
    href: '#',
  },
]
