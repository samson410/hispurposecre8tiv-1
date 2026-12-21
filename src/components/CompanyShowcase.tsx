'use client'

import { useState } from 'react'
import { getCloudinaryPosterUrl } from '@/lib/cloudinary'
import { WORKS } from '@/data/works'

// Four-item selected-project carousel with a centered summary and pagination.
export function CompanyShowcase() {
  const featuredWorks = WORKS.slice(0, 4)
  const [activeIndex, setActiveIndex] = useState(0)
  const work = featuredWorks[activeIndex]

  // Wrap carousel selection so both pagination controls remain available at every item.
  function move(direction: number) {
    setActiveIndex((current) => (current + direction + featuredWorks.length) % featuredWorks.length)
  }

  return (
    <section className="selected-work-section" aria-labelledby="selected-work-title">
      {/* The selected work eyebrow leads into one project at a time. */}
      <p className="eyebrow">SELECTED WORK</p>
      {/* Project heading and frame remain centered and share the same active work item. */}
      <h2 id="selected-work-title">{work.title}</h2>
      <div className="selected-work-frame" role="img" aria-label={`Selected project: ${work.title}`} style={{ backgroundImage: `url("${getCloudinaryPosterUrl(work.cloudinaryVideoUrl, work.posterTimestampSec, work.customPosterUrl)}")` }} />
      {/* Project summary sits immediately above the centered, touch-friendly carousel controls. */}
      <p className="selected-work-summary">{work.summary}</p>
      <div className="selected-work-pagination" aria-label="Selected work pagination">
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}>&lt;</button>
        <span aria-live="polite">{activeIndex + 1} - {featuredWorks.length}</span>
        <button type="button" aria-label="Next project" onClick={() => move(1)}>&gt;</button>
      </div>
    </section>
  )
}

// Team strengths remain a single centered vertical slider at every viewport size.
export function StrengthsSlider() {
  const strengths = [
    { title: 'STRATEGIC CLARITY', description: 'We align creative decisions to the business challenge, so the work has a clear purpose and a useful measure of success.' },
    { title: 'SENIOR OWNERSHIP', description: 'The core team stays close to the brief and the detail, keeping communication direct and delivery accountable.' },
    { title: 'CONNECTED CRAFT', description: 'Strategy, production, and final assets move together, creating work that feels coherent from first idea to last frame.' },
    { title: 'BUILT FOR USE', description: 'We consider where and how the work will be used, then prepare the formats and handoff your team needs.' },
  ] as const
  const [activeIndex, setActiveIndex] = useState(0)
  const strength = strengths[activeIndex]

  // Keep navigation circular and the label, copy, and controls in their fixed vertical order.
  function move(direction: number) {
    setActiveIndex((current) => (current + direction + strengths.length) % strengths.length)
  }

  return (
    <div className="strengths-content flex flex-col items-center text-center max-w-[720px] mx-auto px-5">
      {/* The strength eyebrow is always the first item in the vertical stack. */}
      <p className="eyebrow">STRENGTHS</p>
      {/* The active strength title follows directly beneath its label. */}
      <h2 className="strength-title mt-6" aria-live="polite">{strength.title}</h2>
      {/* The active description stays concise and centered beneath its title. */}
      <p className="strength-description mt-5">{strength.description}</p>
      {/* Pagination is always last and centered below the complete strength description. */}
      <div className="strength-pagination mt-10" aria-label="Team strengths pagination">
        <button type="button" aria-label="Previous strength" onClick={() => move(-1)}>&lt;</button>
        <span aria-live="polite">{activeIndex + 1} - {strengths.length}</span>
        <button type="button" aria-label="Next strength" onClick={() => move(1)}>&gt;</button>
      </div>
    </div>
  )
}
