// Cloudinary transformations keep thumbnails and previews optimized without altering source assets.

// Safely adds a transformation segment immediately after Cloudinary's upload marker.
function injectCloudinaryTransform(videoUrl: string, transformation: string): string {
  try {
    const url = new URL(videoUrl)
    const uploadMarker = '/video/upload/'
    const uploadIndex = url.pathname.indexOf(uploadMarker)

    if (url.hostname !== 'res.cloudinary.com' || uploadIndex === -1) return videoUrl

    const insertionPoint = uploadIndex + uploadMarker.length
    url.pathname = `${url.pathname.slice(0, insertionPoint)}${transformation}/${url.pathname.slice(insertionPoint)}`
    return url.toString()
  } catch {
    return videoUrl
  }
}

// Builds a single optimized JPEG frame, or returns the explicitly supplied image override.
export function getCloudinaryPosterUrl(videoUrl: string, timestampSec = 1, customPosterUrl?: string): string {
  if (customPosterUrl !== undefined) return customPosterUrl

  const transformedUrl = injectCloudinaryTransform(videoUrl, `so_${timestampSec},f_auto,q_auto,w_960,c_fill`)

  if (transformedUrl === videoUrl) return videoUrl

  try {
    const url = new URL(transformedUrl)
    if (!url.pathname.includes('/video/upload/')) return videoUrl
    url.pathname = url.pathname.replace(/\.(mp4|mov|webm|m4v|avi)$/i, '.jpg')
    return url.toString()
  } catch {
    return videoUrl
  }
}

// Produces a muted, width-capped source for short hover previews.
export function getCloudinaryPreviewVideoUrl(videoUrl: string): string {
  return injectCloudinaryTransform(videoUrl, 'f_auto,q_auto:eco,w_720,ac_none')
}

// Produces a full-quality source for the sound-enabled modal player.
export function getCloudinaryModalVideoUrl(videoUrl: string): string {
  return injectCloudinaryTransform(videoUrl, 'f_auto,q_auto')
}
