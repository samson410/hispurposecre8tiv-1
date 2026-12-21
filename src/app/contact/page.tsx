import type { Metadata } from 'next'
import { ContactFormSection } from '@/components/ContactFormSection'
import { SITE_CONFIG } from '@/data/site'

// Search metadata for the studio contact page.
export const metadata: Metadata = {
  title: 'Contact the Studio',
  description: `Discuss your business priorities with HISPURPOSECRE8TIV. ${SITE_CONFIG.tagline}`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/contact` },
  openGraph: { title: 'Contact HISPURPOSECRE8TIV', description: `Start a project with our creative team. ${SITE_CONFIG.tagline}`, url: `${SITE_CONFIG.siteUrl}/contact`, type: 'website' },
}

// Contact page with direct studio channels and the shared inquiry form.
export default function ContactPage() {
  return <main className="contact-page">
    <section className="contact-hero" aria-labelledby="contact-title"><p className="eyebrow">LET&apos;S TALK ABOUT WHAT&apos;S NEXT</p><h1 id="contact-title">Good work<br /><span>starts here.</span></h1><p>Have a project in mind, a question, or just want to say hello? We&apos;re always open to a good conversation.</p></section>
    <section className="contact-details" aria-label="Team contact details">
      <article className="contact-card"><p className="eyebrow">EMAIL</p><a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}<span aria-hidden="true">↗</span></a><p>For new business and project enquiries.</p></article>
      <article className="contact-card"><p className="eyebrow">PHONE</p><a href={`tel:${SITE_CONFIG.phone.replaceAll(' ', '')}`}>{SITE_CONFIG.phone}<span aria-hidden="true">↗</span></a><p>Speak with our team about your priorities.</p></article>
      <article className="contact-card"><p className="eyebrow">PROJECTS</p><p className="address-card">Built around your business.</p><p>Clear thinking. Considered creative. Measurable outcomes.</p></article>
      {SITE_CONFIG.location && <article className="contact-card"><p className="eyebrow">LOCATION</p><p className="address-card">{SITE_CONFIG.location}</p></article>}
    </section>
    <ContactFormSection />
  </main>
}
