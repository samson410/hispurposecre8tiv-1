'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/data/site'

// Reusable, browser-validated studio inquiry form with explicit consent.
export function ContactFormSection() {
  const [sent, setSent] = useState(false)

  // TODO: Connect backend endpoint here.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section className="contact-form-section" id="start-a-project" aria-labelledby="contact-form-title">
      <div className="contact-content">
        <div className="form-intro"><p className="eyebrow">START A PROJECT</p><h2 id="contact-form-title">LET&apos;S START A CONVERSATION</h2></div>
        {sent ? <p className="form-success" role="status">Thank you for reaching out. Our team will be in touch shortly.</p> : <form className="inquiry-form" onSubmit={handleSubmit}>
        <div className="field-grid">
          <div className="field"><label htmlFor="email">Email <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
          <div className="field"><label htmlFor="firstName">First name <span>*</span></label><input id="firstName" name="firstName" autoComplete="given-name" placeholder="First name" required /></div>
          <div className="field"><label htmlFor="lastName">Last name <span>*</span></label><input id="lastName" name="lastName" autoComplete="family-name" placeholder="Last name" required /></div>
          <div className="field"><label htmlFor="company">Company <span>*</span></label><input id="company" name="company" autoComplete="organization" placeholder="Your company" required /></div>
          <div className="field message-field"><label htmlFor="message">Message <span>*</span></label><textarea id="message" name="message" rows={5} placeholder="Tell us what your business needs to achieve." required /></div>
          <div className="form-bottom">
            <div className="consent-stack">
              <label className="check-row"><input type="checkbox" name="newsletter" /><span>Keep me informed about our work.</span></label>
              <label className="check-row"><input type="checkbox" name="privacy" required /><span>I agree to the <Link href="/privacy">privacy policy</Link>. <b>*</b></span></label>
            </div>
            <button className="outline-button send-button" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <p className="form-note">Or email our team directly at <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a></p>
      </form>}
      </div>
    </section>
  )
}
