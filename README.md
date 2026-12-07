# Beryl Consultants — website

A from-scratch rebuild of [beryl-consults.com](https://beryl-consults.com): a fast, accessible, static marketing site with a
side menu and light/dark mode. Built with [Astro](https://astro.build); the output is plain HTML/CSS with ~4 KB of JavaScript,
so it can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel/shared hosting).

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site → dist/
npm run preview  # serve the built site locally
```

Requires Node 20+.

## Site structure

| Page | Path | Purpose |
|------|------|---------|
| Home | `/` | Hero, principles, services, approach, industries, why us, CTA |
| About | `/about/` | Who we are, mission & vision, values, team (when provided) |
| Services | `/services/` | All service lines + engagement models |
| Service detail ×6 | `/services/<slug>/` | Overview, capabilities, outcomes, deliverables, related services |
| Industries | `/industries/` | Sectors served |
| Our approach | `/approach/` | 4-stage method, ways of working, engagement models |
| Contact | `/contact/` | Enquiry form, contact details, FAQ |
| Privacy | `/privacy/` | Privacy policy |
| 404 | — | Friendly not-found page |

Also generated: `sitemap.xml`, `robots.txt`, canonical + Open Graph tags, and `ProfessionalService` structured data.

## Features

- **Side menu** — sticky sidebar on desktop that collapses to an icon rail (state is remembered); off-canvas drawer on
  mobile and tablet with overlay, Esc-to-close and focus trapping. Services have an expandable sub-menu.
- **Light / dark / auto theme** — segmented switch in the sidebar plus a quick toggle in the mobile top bar. Follows the OS
  setting by default, remembers the choice, and is applied before first paint (no flash).
- **Accessibility** — skip link, semantic landmarks, `aria-current`, visible focus states, keyboard-operable controls,
  reduced-motion support, AA-contrast colour tokens.
- **Performance and privacy** — fonts are self-hosted (no Google Fonts calls), no trackers, no runtime framework.

## Editing content

All content lives in `src/data/`. No page code changes are needed for routine updates.

| File | What it controls |
|------|------------------|
| `src/data/site.ts` | Company name, tagline, contact details, social links, form endpoint, stats, testimonials, team, clients, nav |
| `src/data/services.ts` | Service lines (each generates its own page) and engagement models |
| `src/data/content.ts` | Industries, approach steps, principles, values, FAQs |

Optional sections (stats, testimonials, team, client logos, phone, address, social icons) **stay hidden until you add
data**, so no placeholder or invented content ever appears on the live site.

Design tokens (colours, radii, fonts) are at the top of `src/styles/global.css`.

## Before going live — checklist

The previous site could not be reached from the build environment, so the copy here is a professional starting point,
**not** migrated from the old site. Search the code for `TODO(confirm)`:

- [ ] Confirm company name, tagline and description (`site.ts`)
- [ ] Confirm the contact email (currently `info@beryl-consults.com`, guessed from the domain) and add phone, address, hours
- [ ] Add social profile URLs
- [ ] Review the six service lines and industries against what Beryl actually offers (`services.ts`, `content.ts`)
- [ ] Add verified stats, approved testimonials and team bios/photos (photos go in `public/team/`)
- [ ] Set `formEndpoint` (e.g. Formspree, Basin, Netlify Forms) to receive form submissions directly. Without it, the
      form opens the visitor's email client with the message pre-filled.
- [ ] Have the privacy policy reviewed for the jurisdiction the business operates in
- [ ] Set up redirects from old URLs to the new structure to preserve search rankings

## Deployment

Build command `npm run build`, output directory `dist/`. For shared hosting, upload the contents of `dist/`.
