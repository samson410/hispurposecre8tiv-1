import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/data/site'

// Page-specific search and social metadata for the quality commitment.
export const metadata: Metadata = {
  title: 'Quality',
  description: 'See how HISPURPOSECRE8TIV aligns strategy, production craft, and delivery standards to create clear, reliable work for business.',
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/quality` },
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.fullName,
    title: 'Quality | HISPURPOSECRE8TIV',
    description: 'A thoughtful process and disciplined production standards, from brief to delivery.',
    url: `${SITE_CONFIG.siteUrl}/quality`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quality | HISPURPOSECRE8TIV',
    description: 'A thoughtful process and disciplined production standards, from brief to delivery.',
  },
}

// Quality page: editorial promise, practical production standards, and three clear process pillars.
export default function QualityPage() {
  return (
    <main className="subpage quality-page">
      {/* Quality hero establishes the standard before the detailed process follows. */}
      <section className="subpage-hero quality-hero" aria-labelledby="quality-title">
        <p className="eyebrow">OUR STANDARD</p>
        <h1 id="quality-title">QUALITY IS A<br />SERIES OF DECISIONS.</h1>
        <p>Good work is not an accident. It comes from clear priorities, close collaboration, and care applied consistently from the first conversation to final delivery.</p>
      </section>

      {/* Dark editorial manifesto sets out the team's definition of quality. */}
      <section className="quality-manifesto" aria-labelledby="quality-manifesto-title">
        <p className="eyebrow">THE PRINCIPLE</p>
        <h2 id="quality-manifesto-title">The work should be clear in purpose, precise in execution, and ready to do its job.</h2>
        <p>We measure quality by whether the creative solves the right problem, whether the production holds up to scrutiny, and whether the final work is genuinely useful to the people who need it.</p>
      </section>

      {/* Inverted production standard provides a bright, legible counterpart to the manifesto. */}
      <section className="production-standard" aria-labelledby="production-standard-title">
        <div>
          <p className="eyebrow">PRODUCTION STANDARD</p>
          <h2 id="production-standard-title">No hand-offs without ownership.</h2>
        </div>
        <p>We keep senior creative oversight close to the work. That means fewer gaps between the agreed idea and the delivered asset, direct accountability for detail, and a consistent standard across every format.</p>
      </section>

      {/* Three top-ruled pillars describe the practical process without decorative card chrome. */}
      <section className="process-section" aria-labelledby="process-title">
        <div className="process-intro">
          <p className="eyebrow">HOW WE WORK</p>
          <h2 id="process-title">A clear path to work that holds up.</h2>
        </div>
        <div className="process-grid">
          <article className="process-pillar">
            <p className="process-number">01</p>
            <h3>STRATEGY &amp; SCRIPT</h3>
            <p>Clear creative briefs, narrative structure, and measurable objectives agreed with stakeholders before cameras roll.</p>
          </article>
          <article className="process-pillar">
            <p className="process-number">02</p>
            <h3>PRODUCTION PRECISION</h3>
            <p>Disciplined lighting, motion direction, sound design, and color grading executed by our core team.</p>
          </article>
          <article className="process-pillar">
            <p className="process-number">03</p>
            <h3>DELIVERY &amp; OPTIMIZATION</h3>
            <p>Multi-ratio masters and lightweight web-ready Cloudinary encodes built for fast loading across every device.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
