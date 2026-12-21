'use client'

import { useCallback, useMemo, useState } from 'react'
import { WORK_CATEGORIES, WORKS, type WorkCategory, type WorkItem } from '@/data/works'
import { VideoModal } from './VideoModal'
import { VideoWorkCard } from './VideoWorkCard'

// Instantly filtered video showcase with a single sound-enabled modal player.
export function CaseStudiesGallery() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All')
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null)

  // Keeps the modal close handler stable while playback is active.
  const closeModal = useCallback(() => setSelectedWork(null), [])

  // Avoids remounting cards when the selected category has not changed.
  const filteredWorks = useMemo(
    () => activeCategory === 'All' ? WORKS : WORKS.filter((work) => work.category === activeCategory),
    [activeCategory],
  )

  return (
    <section className="case-gallery" aria-label="Selected case studies">
      {/* Wrapping filters keep every category fully visible on narrow mobile screens. */}
      <div className="case-filters flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full max-w-full" role="group" aria-label="Filter case studies">
        {WORK_CATEGORIES.map((category) => (
          <button
            className={`case-filter whitespace-nowrap shrink-0 px-4 py-2.5 min-h-[44px] text-[11px] sm:text-[12px] tracking-[0.12em] sm:tracking-[0.18em]${activeCategory === category ? ' is-active' : ''}`}
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {filteredWorks.length > 0 ? (
        <div className="case-grid">
          {filteredWorks.map((work) => <VideoWorkCard key={work.id} work={work} onOpen={setSelectedWork} />)}
        </div>
      ) : (
        <p className="case-empty">No projects in this category yet.</p>
      )}
      {selectedWork && <VideoModal work={selectedWork} onClose={closeModal} />}
    </section>
  )
}
