# HISPURPOSECRE8TIV

A Next.js website for HISPURPOSECRE8TIV, a creative team offering strategy, film, motion, and brand systems for business. The project uses the Next.js App Router, React, TypeScript, and Tailwind CSS 4, with shared brand settings and page content organized under `src/`.

## Project overview

The site is organized around a small set of focused routes: a homepage, company profile, capabilities, quality standards, case studies, and contact. Shared navigation, footer, forms, video presentation, typography, and colors are kept in reusable components and design tokens.

### Annotated folder map

```text
src/
├── app/
│   ├── company/page.tsx         Company introduction, team strengths, and working principles
│   ├── quality/page.tsx         Quality promise, production standard, and process pillars
│   ├── what-we-do/page.tsx      Capabilities and shared services slider
│   ├── case-studies/page.tsx    Case-study collection
│   ├── contact/page.tsx         Contact information and inquiry form
│   ├── globals.css              Global styles and CSS custom properties for brand colors
│   ├── layout.tsx               Root layout, shared Navbar/Footer, and site metadata
│   ├── robots.ts                Search crawler rules
│   └── sitemap.ts               Sitemap generated from the configured site URL
├── components/
│   ├── case-studies/            Case-study gallery, video cards, and playback modal
│   ├── ui/BrandLoader.tsx       Brand loader with a slow pulse animation
│   ├── CompanyShowcase.tsx     Selected-work and strengths sliders
│   ├── ContactFormSection.tsx  Inquiry form; connect an email or CRM endpoint at
│   │                            // TODO: Connect backend endpoint here.
│   ├── Footer.tsx               Shared footer and newsletter email handoff
│   ├── Navbar.tsx               Shared responsive navigation
│   └── ServicesSlider.tsx      Shared services slider
├── data/
│   ├── site.ts                  Brand name, NEXT_PUBLIC_SITE_URL, hero lines,
│   │                            services, contact details, and optional commented
│   │                            location fields
│   └── works.ts                 Case-study content and Cloudinary video settings
└── lib/
    └── cloudinary.ts            Cloudinary URL transformations for frame thumbnails,
                                 silent previews, and full-sound modal playback
```

#### Site configuration

Edit `src/data/site.ts` to update the HISPURPOSECRE8TIV brand name (`fullName`), public site URL (`NEXT_PUBLIC_SITE_URL`), homepage hero lines, services, email, and phone details. Optional commented location fields are available in the configuration, but no location information is required by the site.

#### Case-study videos

Use `src/data/works.ts` as the dedicated list for adding and updating projects. Each work item contains its project title, client, category, year, summary, Cloudinary video URL, and thumbnail frame timestamp (`posterTimestampSec`).

#### Cloudinary transformations

`src/lib/cloudinary.ts` automatically creates optimized frame thumbnails, silent hover/mobile in-view previews, and full-quality, full-sound modal playback URLs from a standard Cloudinary video URL.

#### Global colors and loader

Change the CSS custom properties in `src/app/globals.css` to update the site palette globally. `src/components/ui/BrandLoader.tsx` contains the slow-pulse brand loader and its reduced-motion behavior.

#### Contact form integration

`src/components/ContactFormSection.tsx` contains the inquiry form. Its `// TODO: Connect backend endpoint here.` marker identifies where an email delivery or CRM endpoint can be connected. The current form is a front-end confirmation only; it does not send or store submissions.

## Running locally

### Prerequisites

- Node.js 18.18 or newer
- npm

> This project currently uses Next.js 16, which requires Node.js 20.9 or newer. Use Node.js 20.9+ to run the current dependency versions reliably; the 18.18 minimum applies to older Next.js versions.

### Install and run

From the project root, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser. To create and run the production app locally:

```bash
npm run build
npm run start
```

`npm run start` serves the most recent successful production build.

## Adding and updating Cloudinary videos

1. Upload the approved video to Cloudinary and copy its standard delivery URL. It should contain `/video/upload/`, for example `https://res.cloudinary.com/your-cloud/video/upload/v1234567890/project-film.mp4`.
2. Open `src/data/works.ts` and add a `WorkItem` to the `WORKS` array, or replace an existing item’s `cloudinaryVideoUrl`. Keep each project `id` unique and select a category from `WORK_CATEGORIES`.
3. Set `posterTimestampSec` to the point in the video that makes the clearest thumbnail. For example, `posterTimestampSec: 3` selects a frame around three seconds into the source video.
4. Save the file and check the case-studies gallery. The Cloudinary helper generates a resized, optimized image for the chosen frame, a silent preview for hover or mobile in-view playback, and an optimized source for the full-sound modal player.
5. If the generated frame is not suitable, add an optional `customPosterUrl` containing the approved image URL. This overrides the automatically generated thumbnail while leaving video playback unchanged.

Use a timestamp within the actual clip duration. Confirm the source video and any custom poster are published and accessible through their intended Cloudinary delivery settings.

## Pushing to GitHub

For a new local copy that is not already connected to a Git repository, create a repository on GitHub, then run these commands from the project root. Replace `<repo-url>` with the HTTPS or SSH URL for that repository.

```bash
git init
git add .
git commit -m "Initial HISPURPOSECRE8TIV site"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

If the project is already a Git repository, do not run `git init` or add a second `origin`; use the existing repository and push the intended branch instead.

## Deploying on Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the HISPURPOSECRE8TIV GitHub repository and select the branch to deploy. Vercel will detect Next.js and configure the standard build and output settings.
3. Before deploying, open **Project Settings → Environment Variables** and add `NEXT_PUBLIC_SITE_URL` with the public base URL for the deployed site (for example, `https://your-domain.example`). Add it to the environments you plan to use, such as Production and Preview.
4. Deploy the project. The public URL setting is used by canonical metadata, `sitemap.xml`, and `robots.txt`; if you change it later, redeploy so generated metadata and crawler files use the updated value.
5. After deployment, connect any custom domain through the project’s **Settings → Domains** panel, then set `NEXT_PUBLIC_SITE_URL` to that canonical HTTPS URL and redeploy.

## Useful commands

```bash
npm install       # Install project dependencies
npm run dev       # Start the local development server
npm run build     # Create a production build
npm run start     # Serve the latest production build
```
