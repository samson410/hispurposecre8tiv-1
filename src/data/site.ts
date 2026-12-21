// Centralized brand identity, contact details, navigation, and service content.
export const SITE_CONFIG = {
  nameBold: 'KORA',
  nameRegular: 'FRAME',
  fullName: 'Kora Frame',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koraframe.com',
  tagline: 'Creative film, motion, and brand systems built for ambitious businesses.',
  email: 'hello@koraframe.com',
  phone: '+234 809 555 0148',
  addressLine1: '14 Admiralty Way, Lekki Phase 1',
  addressLine2: 'Lagos, Nigeria',
  registration: 'RC 1948204',
  heroLines: ['YOUR', 'CREATIVE', 'PARTNER FOR', 'BOLD BRAND', 'SYSTEMS'],
  navigation: [
    { label: 'Company', href: '/company' },
    { label: 'Quality', href: '/quality' },
    { label: 'What we do', href: '/what-we-do' },
    { label: 'Case studies', href: '/case-studies' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { title: 'CREATIVE DIRECTION', description: ['A clear point of view.', 'Ideas built around your', 'next big move.'] },
    { title: 'BRAND FILMS', description: ['Stories with feeling.', 'Crafted to hold attention', 'and move people.'] },
    { title: 'MOTION IDENTITY', description: ['A brand in motion.', 'Distinctive systems made', 'to work everywhere.'] },
    { title: 'CAMPAIGN PRODUCTION', description: ['One idea, many moments.', 'Produced with precision', 'from start to finish.'] },
    { title: '3D & PRODUCT VISUALS', description: ['Make the unseen tangible.', 'Product worlds shaped', 'with light and detail.'] },
    { title: 'DIGITAL LAUNCH SYSTEMS', description: ['Built for the first click.', 'Connected launch assets', 'that create momentum.'] },
  ],
} as const

// Shared content types keep route metadata and navigation consistent.
export type SiteRoute = '/' | '/company' | '/quality' | '/what-we-do' | '/case-studies' | '/contact'
