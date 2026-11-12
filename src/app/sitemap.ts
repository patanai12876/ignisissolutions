import type { MetadataRoute } from 'next'
import { serviceRoutes } from '@/data/services'

const siteUrl = 'https://ignisissolutions.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Main Pages
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/portfolio`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // Canonical Service Pages
    ...serviceRoutes.map(({ slug }) => ({
      url: `${siteUrl}/services/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),

    // Legal Pages
    {
      url: `${siteUrl}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
