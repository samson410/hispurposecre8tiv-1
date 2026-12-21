'use client'

import { useEffect, useState } from 'react'
import { BrandLoader } from '@/components/ui/BrandLoader'

// Briefly show the brand pulse without blocking content or trapping navigation.
export default function Loading() {
  const [visible, setVisible] = useState(true)

  // Remove the pulse quickly; the loading boundary remains non-blocking.
  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 850)
    return () => window.clearTimeout(timeout)
  }, [])

  return visible ? <BrandLoader /> : null
}
