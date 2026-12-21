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

  // Shared services section uses the active SITE_CONFIG.services entry and bottom pagination.
  return (
    <section className="services-section" aria-labelledby="services-heading">
      <div className="services-content">
        <p className="eyebrow" id="services-heading">SERVICES</p>
        <div className="service-slide" aria-live="polite" aria-atomic="true">
          <h3>{service.title}</h3>
          <p className="service-description">{service.description.map((line) => <span key={line}>{line}</span>)}</p>
        </div>
        <div className="service-pagination">
          <button className="service-arrow" type="button" aria-label="Previous service" onClick={() => move(-1)}>←</button>
          <span className="service-counter" aria-live="polite">{active + 1} - {SITE_CONFIG.services.length}</span>
          <button className="service-arrow" type="button" aria-label="Next service" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  )
}
