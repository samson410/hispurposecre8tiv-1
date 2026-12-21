import type { Metadata } from 'next'
import { CompanyShowcase, StrengthsSlider } from '@/components/CompanyShowcase'
import { SITE_CONFIG } from '@/data/site'

// Page-specific search and social metadata for the company profile.
export const metadata: Metadata = {
  title: 'Company',
  description: 'Meet the HISPURPOSECRE8TIV team: a focused creative partner for business leaders who need clear direction and reliable delivery.',
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/company` },
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.fullName,
    title: 'Company | HISPURPOSECRE8TIV',
    description: 'A senior creative team bringing strategic clarity and considered craft to business challenges.',
    url: `${SITE_CONFIG.siteUrl}/company`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Company | HISPURPOSECRE8TIV',
    description: 'A senior creative team bringing strategic clarity and considered craft to business challenges.',
  },
}

// Company page: team introduction, selected projects, working principles, and craft.
export default function CompanyPage() {
  return (
    <main className="subpage company-page">
      {/* Company hero pairs a direct team statement with a concise business-facing introduction. */}
      <section className="subpage-hero company-hero" aria-labelledby="company-title">
        <p className="eyebrow">THE COMPANY</p>
        <h1 id="company-title">A CREATIVE<br />TEAM WITH<br />PURPOSE.</h1>
        <p className="company-hero-copy">We bring strategy, film, motion, and brand systems together in one accountable team—helping business leaders make complex ideas clear and useful.</p>
      </section>

      {/* Selected work pairs each project title and summary with a centered, wide video frame. */}
      <CompanyShowcase />

      {/* The strengths slider keeps its label, statement, description, and controls in one column. */}
      <section className="strengths-section" aria-label="Team strengths">
        <StrengthsSlider />
      </section>

      {/* Mission is the dark editorial statement that leads directly into the inverted vision. */}
      <section className="manifesto-block mission-block" aria-labelledby="mission-title">
        <p className="eyebrow">OUR MISSION</p>
        <h2 id="mission-title">Make meaningful work easier to understand, trust, and act on.</h2>
        <p>We connect a clear business objective to a strong creative idea, then carry that idea through every decision that shapes the final work.</p>
      </section>

      {/* Vision reverses the surface and type tokens immediately after the mission block. */}
      <section className="manifesto-block vision-block" aria-labelledby="vision-title">
        <p className="eyebrow">OUR VISION</p>
        <h2 id="vision-title">Creative partnership with clarity at every step.</h2>
        <p>We want every business to have access to thoughtful creative leadership, disciplined production, and work that earns its place in the world.</p>
      </section>

      {/* Studio craft closes with the team's standards beside a square monochrome image. */}
      <section className="studio-craft-section grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center" aria-labelledby="craft-title">
        <div className="studio-craft-copy">
          <p className="eyebrow">STUDIO CRAFT</p>
          <h2 id="craft-title">Considered thinking.<br />Carefully made.</h2>
          <p className="studio-craft-lead">Strong creative work is the result of sound decisions, made together and carried through.</p>
          <p className="studio-craft-detail">Our core team stays close to the brief from the first conversation to final delivery. That continuity keeps the work coherent, gives stakeholders clear points of contact, and protects quality without adding unnecessary layers.</p>
        </div>
        <div className="studio-craft-image" role="img" aria-label="Monochrome sculptural detail in a considered studio setting" />
      </section>
    </main>
  )
}
