/**
 * The founder's qualifications, registrations and roles, grouped and linked to the
 * organisation behind each one. Logos live in /public/images/affiliations/.
 *
 * To add an entry: add the organisation to `orgs` (with `logo` if you have the official
 * file; without it a lettered plate is shown), then reference it from a group below.
 */

export type Org = {
  name: string;
  /** Short name used on lettered plates and in alt text, e.g. 'NIPR'. */
  short: string;
  /** Official logo file. Leave out when no official file is available. */
  logo?: string;
  /** Logo shape: 'wide' wordmarks get more width, 'square' crests and badges get more height. */
  shape?: 'wide' | 'square';
};

export const orgs = {
  pau: { name: 'Pan-Atlantic University', short: 'PAU', logo: '/images/affiliations/pan-atlantic-university.webp', shape: 'wide' },
  gccc: { name: 'Global Communication Certification Council (IABC)', short: 'GCCC', logo: '/images/affiliations/gccc.webp', shape: 'square' },
  iabc: { name: 'International Association of Business Communicators', short: 'IABC', logo: '/images/affiliations/iabc.svg', shape: 'wide' },
  tekedia: { name: 'Tekedia Institute', short: 'Tekedia' },
  bcu: { name: 'Birmingham City University', short: 'BCU', logo: '/images/affiliations/birmingham-city-university.webp', shape: 'square' },
  esvarbon: { name: 'Estate Surveyors and Valuers Registration Board of Nigeria', short: 'ESVARBON' },
  niesv: { name: 'Nigerian Institution of Estate Surveyors and Valuers', short: 'NIESV', logo: '/images/affiliations/niesv.webp', shape: 'square' },
  nipr: { name: 'Nigerian Institute of Public Relations', short: 'NIPR' },
  africa2100: { name: 'Africa 2100', short: 'Africa 2100', logo: '/images/affiliations/africa-2100.webp', shape: 'wide' },
  knightfrank: { name: 'Knight Frank Nigeria Academy', short: 'Knight Frank', logo: '/images/affiliations/knight-frank.svg', shape: 'wide' },
} satisfies Record<string, Org>;

export type OrgKey = keyof typeof orgs;

export type Credential = {
  title: string;
  /** Organisation behind the credential; leave out when it is not known. */
  org?: OrgKey;
  /** Shown in place of the organisation name, e.g. for a proposed body. */
  orgLabel?: string;
};

export type CredentialGroup = { id: string; title: string; items: Credential[] };

export const founderCredentials: CredentialGroup[] = [
  {
    id: 'qualifications',
    title: 'Qualifications and certification',
    items: [
      { title: 'PhD, Media and Communication', org: 'pau' },
      { title: 'Strategic Communication Management Professional (SCMP)', org: 'gccc' },
      { title: 'Mini-MBA', org: 'tekedia' },
      { title: 'Research Leadership Certificate', org: 'bcu' },
      { title: 'Postgraduate Diploma in Teacher Education' },
    ],
  },
  {
    id: 'memberships',
    title: 'Professional registration and membership',
    items: [
      { title: 'Registered Estate Surveyor and Valuer (RSV)', org: 'esvarbon' },
      { title: 'Member', org: 'niesv' },
      { title: 'Member', org: 'nipr' },
      { title: 'Member', org: 'iabc' },
    ],
  },
  {
    id: 'roles',
    title: 'Leadership and academic roles',
    items: [
      { title: 'Senior Coordinator, Membership, Africa Region Board', org: 'iabc' },
      { title: 'Nigeria Country Lead', org: 'africa2100' },
      { title: 'Consultant and Academy Director', org: 'knightfrank' },
      { title: 'Adjunct Faculty', org: 'pau' },
      { title: 'Pioneer Director of Academics', org: 'niesv', orgLabel: 'NIESV College of Estate Management (proposed)' },
    ],
  },
];

/** Distinct organisations with an official logo, in display order, for compact logo strips. */
export const affiliationLogos: (Org & { key: OrgKey })[] = (['pau', 'gccc', 'iabc', 'niesv', 'knightfrank', 'africa2100', 'bcu'] as OrgKey[])
  .map((key) => ({ key, ...(orgs[key] as Org) }));
