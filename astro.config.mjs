// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

/**
 * Each post page already shows the title as its only <h1>. Editors (for example in
 * Pages CMS) sometimes start the article with the title again as "# Title", or use
 * "#" for section headings. Drop a leading h1 and turn any other h1 into an h2.
 */
const articleHeadings = () => ({
  name: 'article-headings',
  element: {
    filter: ['h1'],
    /** @param {any} node @param {any} ctx */
    visit(node, ctx) {
      const parent = ctx.parent(node);
      const index = ctx.indexOf(node) ?? -1;
      const isFirst = parent?.type === 'root' && parent.children.slice(0, index).every((/** @type {any} */ n) => n.type !== 'element');
      if (isFirst) ctx.removeNode(node);
      else ctx.setField(node, 'tagName', 'h2');
    },
  },
});

/**
 * A picture on its own line becomes a <figure>. The image title, if given
 * (![Alt text](/blog/photo.jpg "Caption")), is shown as the caption.
 * Article pictures load lazily so long posts stay fast.
 */
const articleFigures = () => ({
  name: 'article-figures',
  element: {
    filter: ['p'],
    /** @param {any} node @param {any} ctx */
    visit(node, ctx) {
      const kids = node.children.filter((/** @type {any} */ n) => !(n.type === 'text' && !n.value.trim()));
      if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'img') return;
      const { title, ...props } = kids[0].properties || {};
      const img = { type: 'element', tagName: 'img', properties: { ...props, loading: 'lazy', decoding: 'async' }, children: [] };
      const caption = typeof title === 'string' && title.trim()
        ? [{ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: title.trim() }] }]
        : [];
      ctx.replaceNode(node, { type: 'element', tagName: 'figure', properties: { className: ['article-figure'] }, children: [img, ...caption] });
    },
  },
});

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
  markdown: { processor: satteri({ hastPlugins: [articleHeadings, articleFigures] }) },
});
