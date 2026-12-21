'use client'

import Link from 'next/link'
import { useState } from 'react'
import { SITE_CONFIG } from '@/data/site'

// Shared studio details and newsletter sign-up footer.
export function Footer() {
  const [privacy, setPrivacy] = useState(false)

  // Open a prefilled email instead of claiming to subscribe without a connected mailing service.
  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('newsletterEmail') ?? '')
    const subject = encodeURIComponent('Newsletter subscription request')
    const body = encodeURIComponent(`Please add ${email} to the Kora Frame newsletter.`)
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`
  }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <p className="eyebrow">LET&apos;S MAKE SOMETHING MATTER</p>
          <h2 id="footer-contact-title">Contact us</h2>
          <address>{SITE_CONFIG.addressLine1}<br />{SITE_CONFIG.addressLine2}</address>
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          <a href={`tel:${SITE_CONFIG.phone.replaceAll(' ', '')}`}>{SITE_CONFIG.phone}</a>
          <span className="registration">{SITE_CONFIG.registration}</span>
        </section>
        <section className="footer-subscribe" aria-labelledby="subscribe-title">
          <h3 id="subscribe-title">Subscribe to the newsletter</h3>
          <form onSubmit={handleSubscribe}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <div className="subscribe-row"><input id="newsletter-email" name="newsletterEmail" type="email" placeholder="Your email address" required /><button className="subscribe-button" type="submit">SUBSCRIBE <span aria-hidden="true">↗</span></button></div>
            <label className="check-row footer-check"><input type="checkbox" checked={privacy} onChange={(event) => setPrivacy(event.target.checked)} required /><span>I agree to the <Link href="/privacy">privacy policy</Link>.</span></label>
            <p className="form-feedback">Opens your email app to send the request.</p>
          </form>
          <div className="footer-bottom"><Link href="/" className="wordmark footer-wordmark"><strong>{SITE_CONFIG.nameBold}</strong><span>{SITE_CONFIG.nameRegular}</span></Link><div className="policy-links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
        </section>
      </div>
      <div className="footer-legal"><span>© {new Date().getFullYear()} Kora Frame</span><span>Independent creative studio · Lagos, Nigeria</span></div>
    </footer>
  )
}
