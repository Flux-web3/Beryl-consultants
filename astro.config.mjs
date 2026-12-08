// @ts-check
import { defineConfig } from 'astro/config';

// Production URL: used for canonical links, Open Graph tags and the sitemap.
export default defineConfig({
  site: 'https://www.beryl-consults.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Old WordPress URLs → new structure (preserves links and search rankings).
  redirects: {
    '/basic-premium-services': '/services/',
    '/meet-our-dynamic-team': '/team/',
    '/feed': '/rss.xml',
    '/comments/feed': '/rss.xml',
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
