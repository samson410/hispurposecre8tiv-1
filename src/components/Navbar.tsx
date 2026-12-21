'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '@/data/site'

// Shared fixed navigation with an accessible mobile slide-over drawer.
export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the drawer whenever a destination is selected.
  function closeDrawer() {
    setOpen(false)
  }

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="nav-inner">
        <Link href="/" className="wordmark" aria-label="HISPURPOSECRE8TIV home">
          <strong>{SITE_CONFIG.nameBold}</strong><span>{SITE_CONFIG.nameRegular}</span>
        </Link>
        <div className="desktop-nav">
          {SITE_CONFIG.navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className="nav-link">{item.label}</Link>
          ))}
          <span className="language-mark">EN</span>
        </div>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <div className="drawer-top"><span className="eyebrow">HISPURPOSECRE8TIV</span><button className="drawer-close" onClick={closeDrawer} aria-label="Close navigation"><X aria-hidden="true" /></button></div>
        <Link href="/" onClick={closeDrawer} className="drawer-link">Home <span>↗</span></Link>
        {SITE_CONFIG.navigation.map((item) => <Link key={item.href} href={item.href} onClick={closeDrawer} aria-current={pathname === item.href ? 'page' : undefined} className="drawer-link">{item.label}<span>↗</span></Link>)}
        <p className="drawer-note">Speak with our team: {SITE_CONFIG.email}</p>
      </div>
      {open && <button className="drawer-scrim" aria-label="Close navigation overlay" onClick={closeDrawer} />}
    </header>
  )
}
