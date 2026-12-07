/**
 * ---------------------------------------------------------------------------
 *  SITE CONFIGURATION — the single place to edit company facts.
 * ---------------------------------------------------------------------------
 *  Every value marked `TODO(confirm)` was NOT taken from the old website
 *  (it could not be reached from the build environment). Confirm or replace
 *  each one before going live. Optional fields left empty ('' or []) are
 *  hidden automatically, so nothing fake is ever shown to visitors.
 */

export const site = {
  name: 'Beryl Consultants', // TODO(confirm) exact legal / trading name
  shortName: 'Beryl',
  tagline: 'Clear strategy. Confident execution.', // TODO(confirm)
  description:
    'Beryl Consultants is an independent advisory firm helping organisations sharpen strategy, strengthen operations and deliver change that lasts.', // TODO(confirm)
  url: 'https://beryl-consults.com',
  foundedYear: '', // e.g. '2015' — hidden when empty. TODO(confirm)

  contact: {
    email: 'info@beryl-consults.com', // TODO(confirm) — guessed from the domain
    phone: '', // e.g. '+44 20 0000 0000' — hidden when empty. TODO(confirm)
    whatsapp: '', // digits only with country code, e.g. '447700900000' — hidden when empty
    address: [] as string[], // e.g. ['12 Example Street', 'London', 'EC1A 1AA'] — hidden when empty
    hours: 'Monday – Friday, 9:00 – 17:00', // TODO(confirm)
    responseTime: 'We reply to every enquiry within one business day.', // TODO(confirm)
  },

  social: {
    linkedin: '', // full URL — hidden when empty
    x: '',
    facebook: '',
    instagram: '',
  },

  /**
   * Contact form delivery. Leave empty to fall back to opening the visitor's
   * email client with the message pre-filled (works with zero backend).
   * To receive submissions directly, paste a form-handler endpoint here,
   * e.g. a Formspree / Basin / Netlify Forms / custom API URL that accepts
   * POSTed form data.
   */
  formEndpoint: '',
} as const;

/** Headline proof points. Shown only if non-empty. Use verified figures only. */
export const stats: { value: string; label: string }[] = [
  // { value: '150+', label: 'Engagements delivered' },
  // { value: '12', label: 'Countries served' },
];

/** Client testimonials. Shown only if non-empty. Use real, approved quotes only. */
export const testimonials: { quote: string; name: string; role: string }[] = [
  // { quote: '…', name: 'Jane Doe', role: 'COO, Example Ltd' },
];

/** Leadership team. Shown only if non-empty. `photo` is a path under /public. */
export const team: { name: string; role: string; bio: string; photo?: string; linkedin?: string }[] = [
  // { name: 'Full Name', role: 'Managing Partner', bio: 'Short bio…', photo: '/team/full-name.jpg' },
];

/** Client / partner names for the logo strip. Shown only if non-empty. */
export const clients: string[] = [];

export type NavItem = { label: string; href: string; icon: string };

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'About', href: '/about/', icon: 'users' },
  { label: 'Services', href: '/services/', icon: 'layers' },
  { label: 'Industries', href: '/industries/', icon: 'building' },
  { label: 'Our approach', href: '/approach/', icon: 'compass' },
  { label: 'Contact', href: '/contact/', icon: 'mail' },
];
