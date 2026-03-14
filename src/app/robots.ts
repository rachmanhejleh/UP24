import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/DE/fuer-kunden/', '/DE/fuer-unternehmen/'],
    },
    sitemap: 'https://umzugplanen24.com/sitemap.xml',
  }
}
