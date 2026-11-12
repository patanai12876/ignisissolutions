export const serviceRoutes = [
  { slug: 'digital-marketing', title: 'Digital Marketing' },
  { slug: 'web-development', title: 'Web Development' },
  { slug: 'branding', title: 'Branding' },
  { slug: 'social-media-management', title: 'Social Media Management' },
  { slug: 'saas-development', title: 'SaaS Development' },
  { slug: 'digital-business-growth', title: 'Digital Business Growth' },
] as const

export type ServiceSlug = (typeof serviceRoutes)[number]['slug']
