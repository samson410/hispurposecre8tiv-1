import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/data/site'

// Sitemap includes the complete planned site navigation.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/company', '/quality', '/what-we-do', '/case-studies', '/contact'] as const
  return routes.map((route) => ({ url: `${SITE_CONFIG.siteUrl}${route}`, lastModified: new Date(), changeFrequency: route === '/' ? 'weekly' : 'monthly', priority: route === '/' ? 1 : route === '/contact' ? 0.7 : 0.6 }))
}
