'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { getCloudinaryPosterUrl, getCloudinaryPreviewVideoUrl } from '@/lib/cloudinary'
import type { WorkItem } from '@/data/works'

// Props connect a single project card to the gallery's modal action.
interface VideoWorkCardProps {
  // Project fields used to render the thumbnail and labels.
  work: WorkItem
  // Opens the full player for the selected project.
  onOpen: (work: WorkItem) => void
}

// A shared owner prevents multiple touch cards from keeping video decoders active together.
let activeTouchPreview: { element: HTMLElement; deactivate: () => void } | null = null

// Lazy frame card mounts muted previews only while focused, hovered, or centered on touch.
export function VideoWorkCard({ work, onOpen }: VideoWorkCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [previewActive, setPreviewActive] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)
  const [isTouchViewport, setIsTouchViewport] = useState(false)

  // Touch devices keep only the sufficiently visible card mounted to limit active decoders.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: none), (pointer: coarse)')
    let observer: IntersectionObserver | undefined

    const updateInputMode = () => {
      const touch = mediaQuery.matches
      setIsTouchViewport(touch)
      observer?.disconnect()
      observer = undefined

      if (touch && cardRef.current) {
        const card = cardRef.current
        const deactivate = () => {
          setPreviewActive(false)
          setPreviewReady(false)
        }
        observer = new IntersectionObserver(([entry]) => {
          const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.65
          if (shouldPlay) {
            const cardCenter = card.getBoundingClientRect().top + card.getBoundingClientRect().height / 2
            const activeRect = activeTouchPreview?.element.getBoundingClientRect()
            const activeCenter = activeRect ? activeRect.top + activeRect.height / 2 : Number.POSITIVE_INFINITY
            if (!activeTouchPreview || activeTouchPreview.element === card || Math.abs(cardCenter - window.innerHeight / 2) < Math.abs(activeCenter - window.innerHeight / 2)) {
              if (activeTouchPreview?.element !== card) activeTouchPreview?.deactivate()
              activeTouchPreview = { element: card, deactivate }
              setPreviewReady(false)
              setPreviewActive(true)
            } else {
              deactivate()
            }
          } else {
            if (activeTouchPreview?.element === card) activeTouchPreview = null
            deactivate()
          }
        }, { threshold: 0.65 })
        observer.observe(card)
      } else {
        if (activeTouchPreview?.element === cardRef.current) activeTouchPreview = null
        setPreviewActive(false)
        setPreviewReady(false)
      }
    }

    updateInputMode()
    mediaQuery.addEventListener('change', updateInputMode)
    return () => {
      mediaQuery.removeEventListener('change', updateInputMode)
      observer?.disconnect()
      if (activeTouchPreview?.element === cardRef.current) activeTouchPreview = null
    }
  }, [])

  // Desktop mouse hover continues to mount a short-lived muted preview.
  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (!isTouchViewport && event.pointerType === 'mouse') {
      setPreviewReady(false)
      setPreviewActive(true)
    }
  }

  // Desktop pointer and keyboard exits release their preview decoder.
  function stopDesktopPreview() {
    if (!isTouchViewport) {
      setPreviewActive(false)
      setPreviewReady(false)
    }
  }

  return (
    <article ref={cardRef} className="work-card">
      <button
        className="work-card-media"
        type="button"
        aria-label={`Play ${work.title} by ${work.client}`}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={stopDesktopPreview}
        onFocus={() => {
          if (!isTouchViewport) {
            setPreviewReady(false)
            setPreviewActive(true)
          }
        }}
        onBlur={stopDesktopPreview}
        onClick={() => onOpen(work)}
      >
        <img
          className="work-card-poster"
          src={getCloudinaryPosterUrl(work.cloudinaryVideoUrl, work.posterTimestampSec, work.customPosterUrl)}
          alt={`Frame from ${work.title} for ${work.client}`}
          loading="lazy"
          decoding="async"
        />
        {previewActive && (
          <video
            className={`work-card-preview${previewReady ? ' is-ready' : ''}`}
            src={getCloudinaryPreviewVideoUrl(work.cloudinaryVideoUrl)}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            aria-hidden="true"
            onCanPlay={() => setPreviewReady(true)}
          />
        )}
        {/* Centered play affordance stays visible but recedes over active preview footage. */}
        <span className={`work-card-play${previewReady ? ' is-playing' : ''}`} aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M5 3.5a.75.75 0 0 1 1.13-.65l7 4.5a.75.75 0 0 1 0 1.3l-7 4.5A.75.75 0 0 1 5 12.5z" />
          </svg>
        </span>
      </button>
      <div className="work-card-caption">
        <div className="work-card-heading">
          <h2>{work.title}</h2>
          <span>{work.year}</span>
        </div>
        <p className="work-card-client">{work.client} <span aria-hidden="true">·</span> {work.category}</p>
        <p className="work-card-summary">{work.summary}</p>
      </div>
    </article>
  )
}
