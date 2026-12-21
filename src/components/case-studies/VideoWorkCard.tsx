'use client'

import { useState, type PointerEvent } from 'react'
import { getCloudinaryPosterUrl, getCloudinaryPreviewVideoUrl } from '@/lib/cloudinary'
import type { WorkItem } from '@/data/works'

// Props connect a single project card to the gallery's modal action.
interface VideoWorkCardProps {
  // Project fields used to render the thumbnail and labels.
  work: WorkItem
  // Opens the full player for the selected project.
  onOpen: (work: WorkItem) => void
}

// Lazy frame card that mounts a muted video only while hovered or keyboard-focused.
export function VideoWorkCard({ work, onOpen }: VideoWorkCardProps) {
  const [previewActive, setPreviewActive] = useState(false)
  const [previewReady, setPreviewReady] = useState(false)

  // Starts playback only for a real mouse pointer, leaving touch devices image-only.
  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === 'mouse') {
      setPreviewReady(false)
      setPreviewActive(true)
    }
  }

  // Releases the video decoder as soon as the pointer exits or focus leaves.
  function stopPreview() {
    setPreviewActive(false)
    setPreviewReady(false)
  }

  return (
    <article className="work-card">
      <button
        className="work-card-media"
        type="button"
        aria-label={`Play ${work.title} by ${work.client}`}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={stopPreview}
        onFocus={() => { setPreviewReady(false); setPreviewActive(true) }}
        onBlur={stopPreview}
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
        <span className="work-card-play" aria-hidden="true">PLAY FILM</span>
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
