import type { Metadata } from 'next'
import Link from 'next/link'
import { ServicesSlider } from '@/components/ServicesSlider'
import { SITE_CONFIG } from '@/data/site'

// Page-specific search and social metadata for the capabilities overview.
export const metadata: Metadata = {
  title: 'What We Do',
  description: 'Explore HISPURPOSECRE8TIV capabilities across creative direction, brand films, motion identity, campaign production, 3D visuals, and digital launches.',
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/what-we-do` },
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.fullName,
    title: 'What We Do | HISPURPOSECRE8TIV',
    description: 'One creative team, from strategic direction through production and digital delivery.',
    url: `${SITE_CONFIG.siteUrl}/what-we-do`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What We Do | HISPURPOSECRE8TIV',
    description: 'One creative team, from strategic direction through production and digital delivery.',
  },
}

// Capabilities page: service overview, practical delivery disciplines, and selected proof.
export default function WhatWeDoPage() {
  return (
    <main className="subpage capabilities-page">
      {/* Capabilities hero positions the offer for decision-makers evaluating a creative partner. */}
      <section className="subpage-hero capabilities-hero" aria-labelledby="capabilities-title">
        <p className="eyebrow">CAPABILITIES</p>
        <h1 id="capabilities-title">ONE TEAM.<br />FROM STRATEGY TO DELIVERY.</h1>
        <p>We bring the right creative disciplines together around your business objective, with clear ownership from the first brief to the final asset.</p>
      </section>

      {/* The shared service slider reads directly from SITE_CONFIG.services. */}
      <ServicesSlider />

      {/* Strategy capability connects research, stakeholder alignment, and a decisive creative brief. */}
      <section className="capability-split grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center" aria-labelledby="strategy-title">
        <div className="capability-copy">
          <p className="eyebrow">DIRECTION &amp; STRATEGY</p>
          <h2 id="strategy-title">Find the point that matters.</h2>
          <p>We work with your team to define the audience, business challenge, and message before production begins. A shared point of view gives every creative decision a clear reason.</p>
          <ul><li>Business and audience alignment</li><li>Creative platform and narrative</li><li>Briefs with agreed measures of success</li></ul>
        </div>
        <div className="capability-image strategy-image" role="img" aria-label="A team reviewing a focused creative brief" />
      </section>

      {/* Production capability shows how direction becomes considered, consistent work. */}
      <section className="capability-split capability-reverse grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center" aria-labelledby="production-title">
        <div className="capability-copy">
          <p className="eyebrow">FILM &amp; PRODUCTION</p>
          <h2 id="production-title">Make the idea tangible.</h2>
          <p>Our core team shapes the work through film, motion, and visual production. Senior creative oversight stays present across the details that audiences notice and stakeholders need to trust.</p>
          <ul><li>Brand films and campaign content</li><li>Motion identity and product visuals</li><li>Production direction through final grade</li></ul>
        </div>
        <div className="capability-image production-image" role="img" aria-label="Monochrome close-up of production equipment and a film set" />
      </section>

      {/* Delivery capability focuses on useful formats, consistency, and dependable handoff. */}
      <section className="capability-split grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center" aria-labelledby="delivery-title">
        <div className="capability-copy">
          <p className="eyebrow">SYSTEMS &amp; DELIVERY</p>
          <h2 id="delivery-title">Built to work beyond the first impression.</h2>
          <p>We prepare each idea to work across the places your business needs it. A considered asset system makes the creative easier to use, maintain, and extend as priorities evolve.</p>
          <ul><li>Channel-ready and multi-ratio masters</li><li>Lightweight digital and web assets</li><li>Practical handoff for internal teams</li></ul>
        </div>
        <div className="capability-image delivery-image" role="img" aria-label="A precise, monochrome arrangement of finished visual assets" />
      </section>

      {/* A centered outline link takes prospective partners to the case-study collection. */}
      <section className="capability-cta" aria-label="Explore our work">
        <p className="eyebrow">SELECTED WORK</p>
        <Link className="outline-button" href="/case-studies">VIEW CASE STUDIES <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  )
}
