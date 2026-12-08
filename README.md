# Beryl Consults website

A from-scratch rebuild of [beryl-consults.com](https://beryl-consults.com) (previously WordPress.com): a fast, accessible static
site with a side menu and light/dark mode, built with [Astro](https://astro.build). The output is plain HTML/CSS with a few KB of
JavaScript and can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages or shared hosting).

All content (copy, services, team, testimonials, clients, contact details, 30 blog posts and 30 gallery images) was migrated
from the previous site in December 2026.

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site → dist/
npm run preview  # serve the built site locally
npm run check    # type-check Astro and TypeScript files
```

Requires Node 20+.

## Site structure

| Page | Path | Notes |
|------|------|-------|
| Home | `/` | Hero, track record (stats + clients), services, testimonials, founder, latest insights |
| About | `/about/` | Who we are (with stats), approach, what sets us apart, sectors and clients, all testimonials |
| Services | `/services/` | 4 service lines, basic/premium packages |
| Service detail ×4 | `/services/<slug>/` | Overview, offerings, outcomes, related testimonials |
| Our team | `/team/` | Founder profile + team |
| Blog | `/blog/`, `/blog/2/`, … | Articles, 12 per page (newest first, latest featured) |
| Article ×30 | `/YYYY/MM/DD/<slug>/` | **Same URLs as the old WordPress posts** |
| Gallery | `/gallery/` | Filterable gallery with lightbox |
| Contact | `/contact/` | WhatsApp / email form, details, FAQ |
| Privacy | `/privacy/` | Privacy policy |

Also generated: `/sitemap.xml`, `/rss.xml`, `robots.txt`, canonical and Open Graph tags, and structured data
(`ProfessionalService`, `BlogPosting`). Old URLs `/basic-premium-services/`, `/meet-our-dynamic-team/` and `/feed/` redirect
to their new equivalents.

## Features

- **Side menu**: sticky sidebar on desktop that collapses to an icon rail (remembered); off-canvas drawer on mobile with
  Esc-to-close and focus trapping; expandable Services sub-menu.
- **Light / dark / auto theme**: switch in the sidebar plus a quick toggle in the mobile top bar. Follows the device setting
  by default, remembers the choice, and is applied before first paint (no flash).
- **WhatsApp-first contact**: “Book a discovery call” buttons open WhatsApp with a pre-filled message; the contact form can
  send via WhatsApp or email.
- **Brand**: colours sampled from the Beryl Consults logo (blue → green); the logo is rendered as a gradient mask so it works
  in both themes.
- **Accessibility**: WCAG 2 AA checks (axe) pass in both themes; skip link, keyboard-operable controls, reduced-motion support.
- **Performance and privacy**: images converted to WebP (blog 30 MB → 5 MB), self-hosted fonts, no trackers.

## Editing content

| What | Where |
|------|-------|
| Company details, contact, socials, online bookstore link, stats, testimonials, team, clients, navigation | `src/data/site.ts` |
| Founder's credentials and affiliation logos (Team page section, Home and About logo strip) | `src/data/credentials.ts`, logos in `public/images/affiliations/` |
| Services, packages, “what sets us apart” | `src/data/services.ts` |
| Approach, sectors, FAQs | `src/data/content.ts` |
| Gallery images (files in `public/images/gallery/`) | `src/data/gallery.ts` |
| Blog posts (images in `public/blog/<slug>/`) | `src/content/blog/*.md` |
| Colours, fonts, spacing | top of `src/styles/global.css` |

### Adding a blog post with Pages CMS (no code)

The repository includes a `.pages.yml` for [Pages CMS](https://pagescms.org), a free, browser-based editor.

1. Go to <https://app.pagescms.org> and sign in with the GitHub account that has access to this repository.
2. Open **Flux-web3/Beryl-consults** (branch `main`) and choose **Blog posts**.
3. Click **Add an entry**, fill in the title, summary, publish date (YYYY-MM-DD), web address
   (`/YYYY/MM/DD/short-title/`), optional cover image and the article, then **Save**.
4. Saving commits to `main`; Vercel rebuilds and publishes the site in about a minute.
   Tick **Draft** to save a post without publishing it.

### Adding a blog post by hand

Create `src/content/blog/my-post.md`:

```md
---
title: "Post title"
description: "One or two sentences (max ~160 characters) used in listings and search results."
date: 2027-01-15
permalink: "/2027/01/15/my-post/"
image: "/blog/my-post/cover.webp"   # optional
categories: ["Professional Updates"]
---

Write the article in Markdown here.
```

## Before going live

- [ ] **Contact form delivery**: set `formEndpoint` in `site.ts` (Formspree, Basin, Netlify Forms…) to receive submissions
      directly. Without it, the form hands off to WhatsApp or the visitor's email app, which already works.
- [ ] **Review claims**: “98% success rate” and the other stats are carried over from the old About page; keep only figures
      you can stand behind.
- [ ] **Gallery**: two outreach flyers (2022/2023) show donation bank details; remove them if those appeals have ended.
- [ ] **Privacy policy**: have it reviewed (e.g. against the Nigeria Data Protection Act 2023).
- [x] **Hosting and DNS**: live on Vercel. `www.beryl-consults.com` is the primary domain; the bare domain redirects to it
      (308). The site URL in `astro.config.mjs` and `src/data/site.ts` must stay on the `www` address to match.
- [ ] **Search Console**: submit `https://www.beryl-consults.com/sitemap.xml`.

## Deployment

Build command `npm run build`, output directory `dist/`. The repository is connected to Vercel, which builds every push and
pull request automatically (production from `main`). For shared hosting instead, upload the contents of `dist/`.
