import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/data/site'

// Allow standard indexing and publish the generated sitemap location.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml` }
}
