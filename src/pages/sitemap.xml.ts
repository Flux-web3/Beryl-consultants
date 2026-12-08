import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { getPosts, POSTS_PER_PAGE } from '../lib/posts';
import { site } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const blogPages = Array.from({ length: Math.max(0, Math.ceil(posts.length / POSTS_PER_PAGE) - 1) }, (_, i) => `/blog/${i + 2}/`);
  const pages = ['/', '/about/', '/services/', ...services.map((s) => `/services/${s.slug}/`), '/team/', '/blog/', ...blogPages, '/gallery/', '/contact/', '/privacy/'];
  const urls = [
    ...pages.map((p) => `  <url><loc>${site.url}${p}</loc></url>`),
    ...posts.map((p) => `  <url><loc>${encodeURI(site.url + p.data.permalink)}</loc><lastmod>${(p.data.updated ?? p.data.date).toISOString()}</lastmod></url>`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
