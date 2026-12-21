import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ContactFormSection } from '@/components/ContactFormSection'
import { ServicesSlider } from '@/components/ServicesSlider'
import { SITE_CONFIG } from '@/data/site'

// Search metadata for the Kora Frame homepage.
export const metadata: Metadata = {
  title: 'Creative Film, Motion & Brand Systems',
  description: SITE_CONFIG.tagline,
  alternates: { canonical: SITE_CONFIG.siteUrl },
  openGraph: { title: 'Kora Frame — Creative Film & Brand Systems', description: SITE_CONFIG.tagline, url: SITE_CONFIG.siteUrl, type: 'website' },
}

// Homepage story: brand declaration, company introduction, capabilities, and inquiry.
export default function HomePage() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="home-title">
        <Image className="hero-image" src="/kora-studio.png" alt="Sculptural chrome ribbon in a dark studio, caught in a beam of light" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="eyebrow hero-kicker">INDEPENDENT CREATIVE STUDIO · LAGOS</p><h1 id="home-title">{SITE_CONFIG.heroLines.map((line, index) => <span key={line} className={`hero-line hero-line-${index + 1} ${index % 2 === 0 ? 'hero-light' : 'hero-bold'}`}>{line}</span>)}</h1></div>
        <div className="hero-foot"><span>FILM · MOTION · IDENTITY</span><Link href="#company-intro">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></Link><span>06°26&apos;N 03°27&apos;E</span></div>
      </section>
      <section className="editorial-section company-intro" id="company-intro" aria-labelledby="company-heading">
        <p className="eyebrow">COMPANY</p><h2 id="company-heading">Ideas with intention.<br />Craft with a point of view.</h2><p className="editorial-copy">We&apos;re an independent creative studio partnering with ambitious businesses to turn sharp thinking into work that people feel, remember, and act on.</p><Link className="outline-button" href="/company">LEARN MORE <span aria-hidden="true">↗</span></Link>
      </section>
      <ServicesSlider />
      <section className="editorial-section what-we-do" aria-labelledby="what-heading"><p className="eyebrow">WHAT WE DO</p><h2 id="what-heading">Build the feeling.<br />Then make it move.</h2><p className="editorial-copy">From first spark to final frame, we bring brand stories to life across film, motion, campaigns, and digital experiences.</p><Link className="outline-button" href="/what-we-do">LEARN MORE <span aria-hidden="true">↗</span></Link></section>
      <ContactFormSection />
    </main>
  )
}
