import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SITE_CONFIG } from '@/data/site'
import './globals.css'

// Load the single brand typeface and expose its CSS variable to the app.
const montserrat = Montserrat({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], display: 'swap', variable: '--font-kora' })

// Global metadata establishes canonical, social, and crawler defaults.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: { default: 'Kora Frame — Creative Film & Brand Systems', template: '%s | Kora Frame' },
  description: SITE_CONFIG.tagline,
  alternates: { canonical: SITE_CONFIG.siteUrl },
  openGraph: { type: 'website', siteName: SITE_CONFIG.fullName, title: 'Kora Frame — Creative Film & Brand Systems', description: SITE_CONFIG.tagline, url: SITE_CONFIG.siteUrl, images: [{ url: '/kora-studio.png', width: 1536, height: 1024, alt: 'Kora Frame creative studio' }] },
  twitter: { card: 'summary_large_image', title: 'Kora Frame — Creative Film & Brand Systems', description: SITE_CONFIG.tagline, images: ['/kora-studio.png'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
}

// Dark theme color is consistent across mobile browser chrome and the canvas.
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#000000' }

// Root app shell with shared navigation, footer, and organization structured data.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: SITE_CONFIG.fullName, url: SITE_CONFIG.siteUrl, email: SITE_CONFIG.email, telephone: SITE_CONFIG.phone, address: { '@type': 'PostalAddress', streetAddress: SITE_CONFIG.addressLine1, addressLocality: 'Lagos', addressCountry: 'NG' } }
  return <html lang="en" className="bg-background"><body className={`${montserrat.variable} font-sans antialiased`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
    <Navbar />{children}<Footer />{process.env.NODE_ENV === 'production' && <Analytics />}
  </body></html>
}
