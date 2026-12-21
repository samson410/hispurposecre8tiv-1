// Case study content lives here so the team can add or revise projects without changing gallery components.
// To add a project, append a WorkItem with a unique id; to change its video, replace cloudinaryVideoUrl with a standard Cloudinary /video/upload/ URL.

// Filter choices stay aligned with each project's category.
export const WORK_CATEGORIES = ['All', 'Brand Films', 'Product Motion', 'Campaigns', '3D & Visuals'] as const

// Shared shape for each editable case study entry.
export type WorkCategory = (typeof WORK_CATEGORIES)[number]

// Content required by the case-study grid, hover preview, and modal player.
export interface WorkItem {
  // Stable identifier used as the React key.
  id: string
  // Short project title shown below the video frame.
  title: string
  // Business or product team represented by the work.
  client: string
  // Gallery filter this project belongs to.
  category: WorkCategory
  // Year the team completed the deliverable.
  year: string
  // One concise sentence explaining the work produced.
  summary: string
  // Standard Cloudinary video URL used to create the frame and playback variants.
  cloudinaryVideoUrl: string
  // Exact second from the source video used for the initial thumbnail.
  posterTimestampSec: number
  // Optional image URL that overrides the generated Cloudinary frame.
  customPosterUrl?: string
}

// Business-facing sample work; replace video URLs and copy with approved project details.
export const WORKS: WorkItem[] = [
  {
    id: 'arcwell-brand-film',
    title: 'A clearer story for complex systems',
    client: 'Arcwell Systems',
    category: 'Brand Films',
    year: '2025',
    summary: 'We produced a concise brand film that makes a complex offer easier for decision-makers to understand.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
    posterTimestampSec: 2,
  },
  {
    id: 'morrow-product-motion',
    title: 'Product, made tangible',
    client: 'Morrow Beverage',
    category: 'Product Motion',
    year: '2025',
    summary: 'We created a polished motion system that shows product features with clarity across launch assets.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4',
    posterTimestampSec: 3,
  },
  {
    id: 'lumen-launch-campaign',
    title: 'One idea across every touchpoint',
    client: 'Lumen Health',
    category: 'Campaigns',
    year: '2024',
    summary: 'We delivered a coordinated campaign toolkit that kept the core message consistent across formats.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/elephants.mp4',
    posterTimestampSec: 4,
  },
  {
    id: 'fieldnote-visual-world',
    title: 'A visual world built to scale',
    client: 'Fieldnote Audio',
    category: '3D & Visuals',
    year: '2024',
    summary: 'We developed a flexible 3D visual language that gives product communications a distinctive point of view.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/cld-sample-video.mp4',
    posterTimestampSec: 2,
  },
  {
    id: 'volta-brand-film',
    title: 'Turning ambition into momentum',
    client: 'Volta Mobility',
    category: 'Brand Films',
    year: '2023',
    summary: 'We shaped a founder-led brand film that connects the product vision to a practical business case.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
    posterTimestampSec: 5,
  },
  {
    id: 'formline-product-visuals',
    title: 'Detail that earns attention',
    client: 'Formline Labs',
    category: '3D & Visuals',
    year: '2023',
    summary: 'We produced product visuals that make the details of a new offer clear before a customer conversation.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
    posterTimestampSec: 1,
  },
]
