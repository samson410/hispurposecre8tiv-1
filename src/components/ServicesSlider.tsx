'use client'

import { useState } from 'react'
import { SITE_CONFIG } from '@/data/site'

// Keyboard-accessible text slider for the studio's six core services.
export function ServicesSlider() {
  const [active, setActive] = useState(0)
  const service = SITE_CONFIG.services[active]

  // Wrap around the service list so both controls remain useful at the ends.
  function move(direction: number) {
    setActive((current) => (current + direction + SITE_CONFIG.services.length) % SITE_CONFIG.services.length)
  }

  return (
    <section className="services-section" aria-labelledby="services-heading">
      <div className="services-top"><p className="eyebrow" id="services-heading">SERVICES</p><span className="service-counter">{active + 1} <i>/</i> {SITE_CONFIG.services.length}</span></div>
      <div className="service-slide" aria-live="polite" aria-atomic="true"><h3>{service.title}</h3><div className="service-details"><p>{service.description.map((line) => <span key={line}>{line}</span>)}</p><div className="service-controls"><button type="button" aria-label="Previous service" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next service" onClick={() => move(1)}>→</button></div></div></div>
      <div className="service-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / SITE_CONFIG.services.length})` }} /></div>
    </section>
  )
}
