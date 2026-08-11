import type { MetadataRoute } from 'next'
import { PERSONAL } from '@/lib/constants/personal'

/** Minimal sitemap — single landing page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PERSONAL.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1
    }
  ]
}
