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
    id: 'handheld-vacuum-dryer-motion',
    title: 'Mode clarity in close-up motion',
    client: 'Product Client',
    category: 'Product Motion',
    year: '2025',
    summary: 'We highlighted the Low, High, Dry, and Vacuum controls of a handheld unit through clean studio lighting.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775114609/3d_short_clip___02_lzkqzz.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'cimbria-grain-dryer-cutaway',
    title: 'Inside an industrial grain dryer',
    client: 'Cimbria',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We built an exterior-to-cutaway 3D sequence showing airflow, internal baffles, and discharge across a grain dryer tower.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069446/Mr_jonas_project_axo7s9.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'macro-dual-flow-ro-system',
    title: 'Dual-flow hardware, clearly framed',
    client: 'MACRO',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We showcased the stainless cylinders, pressure gauge, and dual-flow manifold of a mobile filtration unit on a dark stage.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069407/FInal_RO_ani_xwrymp.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'ripple-plus-cgi-reveal',
    title: 'Minimal silhouette, unmistakable mark',
    client: 'ripple+',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We crafted a dark, low-key CGI product reveal built around matte curvature and crisp wordmark lighting.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775197543/Final_Ripple_Ani_Ht_zrmesq.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'floating-stage-modular-deck',
    title: 'Modular assembly over water',
    client: 'floatingstage.com',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We animated the frame grid and deck panels dropping into place to explain rapid on-water stage assembly.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069298/Floating_stage_project_for_Mr_Dan_1_tgvmho.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'precision-hinge-mechanism',
    title: 'Mechanical movement without guesswork',
    client: 'Industrial Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We produced a focused 3D sequence demonstrating hinge geometry and smooth load articulation.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/v1775069259/hinge_video_4_fntdbt.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'product-short-clip-05',
    title: 'Compact product study in motion',
    client: 'Product Client',
    category: 'Product Motion',
    year: '2025',
    summary: 'We created a concise motion study emphasizing surface finish, form factor, and product proportion.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775114622/3d_short_clip___05_q8ogpt.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'flavour-ice-industrial-unit',
    title: 'Commercial cooling, clearly presented',
    client: 'Flavour Ice',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We delivered a clean 3D visualization presenting commercial ice equipment structure and output.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069154/Flavour_ice___Final_1_omhbfw.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'industrial-lamp-study',
    title: 'Form and beam precision',
    client: 'Lighting Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We staged a controlled 3D showcase highlighting fixture housing, finish, and light distribution.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069154/Final_Lamp_3rd_ani_1_qunix1.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'door-system-3d-explainer',
    title: 'Door engineering made clear',
    client: 'Architectural Client',
    category: 'Brand Films',
    year: '2025',
    summary: 'We produced a step-by-step 3D explainer walking buyers through door construction and hardware fit.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775198345/Door_3d_animations_07_cuwdmh.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'remix-case-product-motion',
    title: 'Protective form from every angle',
    client: 'Remix',
    category: 'Product Motion',
    year: '2025',
    summary: 'We animated crisp orbital turns that make case contours, cutouts, and material texture easy to evaluate.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775082594/Remix_case_ewtfu7.mp4',
    posterTimestampSec: 14,
  },
  {
    id: 'commercial-gym-equipment',
    title: 'Strength hardware built for scale',
    client: 'Fitness Equipment Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We built a 3D product showcase illustrating frame geometry and moving assemblies for commercial gym buyers.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775078137/Final_Gym_Animation_uh4sun.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'product-short-clip-06',
    title: 'Clean silhouette for product launch',
    client: 'Product Client',
    category: 'Product Motion',
    year: '2025',
    summary: 'We produced a focused motion clip designed for product pages and decision-maker decks.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/v1775081878/3d_short_clip___06_sbac6e.mp4',
    posterTimestampSec: 2,
  },
  {
    id: 'excepu-industrial-project',
    title: 'Technical hardware in clear view',
    client: 'Industrial Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We visualized core equipment layout and key external features for technical review and sales.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775083013/excepu_project_ypk2zz.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'iron-appliance-showcase',
    title: 'Everyday hardware, elevated detail',
    client: 'Appliance Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We highlighted soleplate geometry, grip ergonomics, and finish quality in a concise 3D pass.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775077933/Iron_Project_uiei5d.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'wax-unit-product-animation',
    title: 'Controlled heat and clean housing',
    client: 'Industrial Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We created a clear product animation detailing enclosure proportions and operating components.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/v1775077720/wax__Final_v8uxuy.mp4',
    posterTimestampSec: 4,
  },
  {
    id: 'architectural-fireplace-system',
    title: 'Warmth framed in architectural steel',
    client: 'Architectural Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We staged a 3D fireplace sequence balancing clean metalwork with natural flame presentation.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775069361/Fireplace_project_msihuy.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'pipe-inspection-camera',
    title: 'Inspection optics built for tight runs',
    client: 'Industrial Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We demonstrated camera head routing and housing durability for industrial pipe inspection teams.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775078230/Final_Camera_Pipe_Ani_nryexe.mp4',
    posterTimestampSec: 4,
  },
  {
    id: 'social-launch-product-cut',
    title: 'Short-form motion built for feed clarity',
    client: 'Product Client',
    category: 'Campaigns',
    year: '2025',
    summary: 'We delivered a tight campaign cut paced to stop scrolls and show the product immediately.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/v1775082009/Instagram_shot_for_Mr_Jack_vqwrkp.mp4',
    posterTimestampSec: 3,
  },
  {
    id: 'laser-app-interface-motion',
    title: 'App and hardware working in sync',
    client: 'Product Client',
    category: 'Product Motion',
    year: '2025',
    summary: 'We paired laser hardware animation with clean interface cues to explain workflow in seconds.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775082990/Final_app_Laser_ani_myokb9.mp4',
    posterTimestampSec: 4,
  },
  {
    id: 'terbonn-glass-product-motion',
    title: 'Refraction and clarity in glass',
    client: 'Terbonn',
    category: 'Product Motion',
    year: '2025',
    summary: 'We lit and animated glass geometry to emphasize edge clarity, thickness, and surface polish.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775082983/Final_Terbonn_Glass_ani_1_zfucjn.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'thermomix-appliance-showcase',
    title: 'Multi-function appliance, simplified',
    client: 'Thermomix',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We produced an HD 3D sequence presenting vessel assembly, interface clarity, and countertop presence.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/q_auto/f_auto/v1775078176/Thermomix_Revised_Final_HD_lm4f9q.mp4',
    posterTimestampSec: 1,
  },
  {
    id: 'football-hardware-animation',
    title: 'Dynamic motion for sports equipment',
    client: 'Sports Client',
    category: '3D & Visuals',
    year: '2025',
    summary: 'We created a crisp 3D animation showcasing construction detail and controlled movement.',
    cloudinaryVideoUrl: 'https://res.cloudinary.com/dxydu2ubk/video/upload/v1775069205/Final_Football_Ani_c58xme.mp4',
    posterTimestampSec: 1,
},

]
