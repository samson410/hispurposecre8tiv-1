import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ContactFormSection } from '@/components/ContactFormSection'
import { ServicesSlider } from '@/components/ServicesSlider'
import { SITE_CONFIG } from '@/data/site'

// Search metadata for the HISPURPOSECRE8TIV homepage.
export const metadata: Metadata = {
  title: 'Creative Film, Motion & Brand Systems',
  description: SITE_CONFIG.tagline,
  alternates: { canonical: SITE_CONFIG.siteUrl },
  openGraph: { title: 'HISPURPOSECRE8TIV — Creative Direction & Brand Systems', description: SITE_CONFIG.tagline, url: SITE_CONFIG.siteUrl, type: 'website' },
}

// Homepage story: brand declaration, company introduction, capabilities, and inquiry.
export default function HomePage() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="home-title">
        <Image className="hero-image" src="/kora-studio.png" alt="Sculptural chrome ribbon in a dark studio, caught in a beam of light" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content"><h1 id="home-title">{SITE_CONFIG.heroLines.map((line, index) => <span key={line} className={`hero-line hero-line-${index + 1} ${index % 2 === 0 ? 'hero-light' : 'hero-bold'}`}>{line}</span>)}</h1></div>
        <div className="hero-foot"><span>STRATEGY · FILM · IDENTITY</span><Link href="#company-intro">OUR APPROACH <span aria-hidden="true">↓</span></Link></div>
      </section>
      <section className="editorial-section company-intro" id="company-intro" aria-labelledby="company-heading">
        <p className="eyebrow">OUR TEAM</p><h2 id="company-heading">Clear direction.<br />Creative built for business.</h2><p className="editorial-copy">We are an experienced creative team working with business leaders to solve complex brand challenges and deliver work with purpose.</p><Link className="outline-button" href="/company">LEARN MORE <span aria-hidden="true">↗</span></Link>
      </section>
      <ServicesSlider />
      <section className="editorial-section what-we-do" aria-labelledby="what-heading"><p className="eyebrow">CAPABILITIES</p><h2 id="what-heading">One team.<br />From strategy to delivery.</h2><p className="editorial-copy">We align creative direction, production, and digital execution to help your business communicate clearly and grow with confidence.</p><Link className="outline-button" href="/what-we-do">LEARN MORE <span aria-hidden="true">↗</span></Link></section>
      <ContactFormSection />
    </main>
  ) 
}
