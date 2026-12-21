import type { Metadata } from 'next'
import { ContactFormSection } from '@/components/ContactFormSection'
import { SITE_CONFIG } from '@/data/site'

// Search metadata for the studio contact page.
export const metadata: Metadata = {
  title: 'Contact the Studio',
  description: `Start a project with Kora Frame in Lagos. ${SITE_CONFIG.tagline}`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/contact` },
  openGraph: { title: 'Contact Kora Frame', description: `Start a project with our Lagos studio. ${SITE_CONFIG.tagline}`, url: `${SITE_CONFIG.siteUrl}/contact`, type: 'website' },
}

// Contact page with direct studio channels and the shared inquiry form.
export default function ContactPage() {
  return <main className="contact-page">
    <section className="contact-hero" aria-labelledby="contact-title"><p className="eyebrow">LET&apos;S TALK ABOUT WHAT&apos;S NEXT</p><h1 id="contact-title">Good work<br /><span>starts here.</span></h1><p>Have a project in mind, a question, or just want to say hello? We&apos;re always open to a good conversation.</p></section>
    <section className="contact-details" aria-label="Studio contact details">
      <article className="contact-card"><p className="eyebrow">EMAIL</p><a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}<span aria-hidden="true">↗</span></a><p>For new business and general enquiries.</p></article>
      <article className="contact-card"><p className="eyebrow">PHONE</p><a href={`tel:${SITE_CONFIG.phone.replaceAll(' ', '')}`}>{SITE_CONFIG.phone}<span aria-hidden="true">↗</span></a><p>Monday to Friday, 9:00 am – 6:00 pm WAT.</p></article>
      <article className="contact-card"><p className="eyebrow">LAGOS STUDIO</p><p className="address-card">{SITE_CONFIG.addressLine1}<br />{SITE_CONFIG.addressLine2}</p><p>By appointment. We&apos;d love to have you in.</p></article>
    </section>
    <ContactFormSection />
  </main>
}
