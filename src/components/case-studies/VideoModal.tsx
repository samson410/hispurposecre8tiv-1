'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { getCloudinaryModalVideoUrl } from '@/lib/cloudinary'
import type { WorkItem } from '@/data/works'

// Props provide the selected project and a single close action.
interface VideoModalProps {
  // Project currently being viewed.
  work: WorkItem
  // Clears the selected project and unmounts the player.
  onClose: () => void
}

// Full-screen lightbox with sound-enabled playback and keyboard dismissal.
export function VideoModal({ work, onClose }: VideoModalProps) {
  // Escape closes the player, and body scrolling is restored when the modal unmounts.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Gives keyboard users a predictable dismissal shortcut.
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  // Stops video audio on close by removing the player with this component.
  return (
    <div className="video-modal-backdrop" role="presentation" onClick={onClose}>
      <section className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" onClick={(event) => event.stopPropagation()}>
        <header className="video-modal-header">
          <div className="video-modal-heading">
            <p className="eyebrow">{work.client} <span aria-hidden="true">·</span> {work.category} <span aria-hidden="true">·</span> {work.year}</p>
            <h2 id="video-modal-title">{work.title}</h2>
          </div>
          <button className="video-modal-close" type="button" onClick={onClose} aria-label="Close video player">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="video-modal-player">
          <video
            src={getCloudinaryModalVideoUrl(work.cloudinaryVideoUrl)}
            controls
            autoPlay
            playsInline
            muted={false}
            preload="metadata"
          />
        </div>
      </section>
    </div>
  )
}
