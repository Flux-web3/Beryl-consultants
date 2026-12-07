// @ts-check
import { defineConfig } from 'astro/config';

// Production URL: used for canonical links, Open Graph tags and the sitemap.
export default defineConfig({
  site: 'https://beryl-consults.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
