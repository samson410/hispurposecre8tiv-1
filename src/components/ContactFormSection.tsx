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
      <div className="form-intro"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2 id="contact-form-title">Let&apos;s start a<br />conversation.</h2></div>
      {sent ? <p className="form-success" role="status">Thanks for reaching out. We&apos;ll be in touch shortly.</p> : <form className="inquiry-form" onSubmit={handleSubmit}>
        <div className="field-grid">
          <div className="field"><label htmlFor="email">Email <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div>
          <div className="field"><label htmlFor="firstName">First name <span>*</span></label><input id="firstName" name="firstName" autoComplete="given-name" placeholder="First name" required /></div>
          <div className="field"><label htmlFor="lastName">Last name <span>*</span></label><input id="lastName" name="lastName" autoComplete="family-name" placeholder="Last name" required /></div>
          <div className="field"><label htmlFor="company">Company <span>*</span></label><input id="company" name="company" autoComplete="organization" placeholder="Your company" required /></div>
        </div>
        <div className="field message-field"><label htmlFor="message">Tell us a little about your project <span>*</span></label><textarea id="message" name="message" rows={4} placeholder="What are you looking to make?" required /></div>
        <div className="form-bottom">
          <div className="consent-stack">
            <label className="check-row"><input type="checkbox" name="newsletter" /><span>Keep me in the loop with studio news.</span></label>
            <label className="check-row"><input type="checkbox" name="privacy" required /><span>I have read and agree to the <Link href="/privacy">privacy policy</Link>. <b>*</b></span></label>
          </div>
          <button className="outline-button send-button" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button>
        </div>
        <p className="form-note">Or email us directly at <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a></p>
      </form>}
    </section>
  )
}
