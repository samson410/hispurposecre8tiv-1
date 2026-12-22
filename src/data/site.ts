// Centralized brand identity, contact details, navigation, and service content.
const optionalLocation: { location?: string } = {
  // location: '',
}

export const SITE_CONFIG = {
  nameBold: 'HIS',
  nameRegular: 'PURPOSECRE8TIV',
  fullName: 'HISPURPOSECRE8TIV',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koraframe.com',
  tagline: 'Strategic creative direction, film, and brand systems built for business.',
  email: 'Hispurposecre8tiv@gmail.com',
  phone: '+234 809 555 0148',
  ...optionalLocation,
  registration: ' ',
  heroLines: ['CREATIVE', 'DIRECTION', 'BUILT BY', 'OUR TEAM'],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Company', href: '/company' },
    { label: 'Quality', href: '/quality' },
    { label: 'What we do', href: '/what-we-do' },
    { label: 'Case studies', href: '/case-studies' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { title: 'CREATIVE DIRECTION', description: ['Our senior team turns business priorities into a clear creative point of view.', 'Every decision is grounded in strategy and built to move your brand forward.'] },
    { title: 'BRAND FILMS', description: ['We shape your story into a film that earns attention and builds understanding.', 'From concept through delivery, our team protects the idea and the result.'] },
    { title: 'MOTION IDENTITY', description: ['We develop motion systems that make your brand distinctive across channels.', 'Our team balances clear rules with the flexibility your business needs.'] },
    { title: 'CAMPAIGN PRODUCTION', description: ['We turn campaign strategy into consistent, high-quality work across formats.', 'One accountable team carries the idea from planning through production.'] },
    { title: '3D & PRODUCT VISUALS', description: ['We make complex products easier to understand with considered visualisation.', 'Our team brings precision and craft to every asset and application.'] },
    { title: 'DIGITAL LAUNCH SYSTEMS', description: ['We connect launch content and digital touchpoints around a single strategy.', 'Our team helps your business enter the market with clarity and consistency.'] },
  ],
} as const

// Shared content types keep route metadata and navigation consistent.
export type SiteRoute = '/' | '/company' | '/quality' | '/what-we-do' | '/case-studies' | '/contact'
