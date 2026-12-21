import type { Metadata } from 'next'
import { CaseStudiesGallery } from '@/components/case-studies/CaseStudiesGallery'
import { SITE_CONFIG } from '@/data/site'

// Search and social metadata uniquely describe the case-study collection.
export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Selected brand films, product motion, campaigns, and 3D visuals produced by the HISPURPOSECRE8TIV team for business decision-makers.',
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/case-studies` },
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.fullName,
    title: 'Case Studies | HISPURPOSECRE8TIV',
    description: 'Selected work by the HISPURPOSECRE8TIV creative team, built to clarify business stories and support growth.',
    url: `${SITE_CONFIG.siteUrl}/case-studies`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies | HISPURPOSECRE8TIV',
    description: 'Selected work by the HISPURPOSECRE8TIV creative team, built to clarify business stories and support growth.',
  },
}

// Compact introduction followed directly by the filterable project gallery.
export default function CaseStudiesPage() {
  return (
    <main className="case-page">
      <section className="case-intro" aria-labelledby="case-title">
        <p className="eyebrow">CASE STUDIES</p>
        <h1 id="case-title">SELECTED WORK BY OUR TEAM</h1>
        <p className="case-intro-copy">
          We turn business priorities into precise creative work.<br className="case-copy-break" />
          Our team delivers brand films, motion systems, and campaign assets built for growth.
        </p>
      </section>
      <CaseStudiesGallery />
    </main>
  )
}
