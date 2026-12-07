/**
 * Gallery — migrated from the previous website’s Gallery page (original order).
 * Add images to public/images/gallery/ and list them here.
 */
export const galleryCategories = {
  training: 'Training & workshops',
  events: 'Events & speaking',
  webinars: 'Webinars & features',
  outreach: 'Community outreach',
} as const;

export type GalleryItem = { src: string; width: number; height: number; alt: string; category: keyof typeof galleryCategories };

export const gallery: GalleryItem[] = [
  {
    "src": "/images/gallery/website-post-1.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Dr. Beryl Ehondor presenting on media, trends and energy communications"
  },
  {
    "src": "/images/gallery/website-post-21.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Town and Gown ceremony at Covenant University with the Department of Estate Management"
  },
  {
    "src": "/images/gallery/website-post-14.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Training session on the life of an entrepreneur in a corporate boardroom"
  },
  {
    "src": "/images/gallery/website-post-5.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Workshop participants in a seaside training room"
  },
  {
    "src": "/images/gallery/website-post-8.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Short course on strategic communication, crisis and stakeholder management at NAPE AICE 2023"
  },
  {
    "src": "/images/gallery/website-post-7.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Dr. Beryl Ehondor receiving recognition at NAPE AICE 2023"
  },
  {
    "src": "/images/gallery/website-post-11.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Africa 2100 entrepreneurship workshop on the STP marketing model"
  },
  {
    "src": "/images/gallery/website-post-10.webp",
    "width": 1080,
    "height": 1080,
    "category": "outreach",
    "alt": "Schoolchildren holding gift packs during a community outreach"
  },
  {
    "src": "/images/gallery/website-post-19.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Dr. Beryl Ehondor with executives at a corporate event"
  },
  {
    "src": "/images/gallery/website-post-2.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Dr. Beryl Ehondor at work, writing at her desk"
  },
  {
    "src": "/images/gallery/website-post-13.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Selfie with Africa 2100 Foundation programme participants"
  },
  {
    "src": "/images/gallery/antnpig-edit-7-.webp",
    "width": 1080,
    "height": 380,
    "category": "events",
    "alt": "“Ant & Pig” children’s book by Dr. Beryl Ehondor"
  },
  {
    "src": "/images/gallery/website-post-4.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Corporate training session in progress"
  },
  {
    "src": "/images/gallery/website-post-3.webp",
    "width": 1080,
    "height": 1080,
    "category": "outreach",
    "alt": "Community outreach donation to a school"
  },
  {
    "src": "/images/gallery/website-post-12.webp",
    "width": 1080,
    "height": 1080,
    "category": "training",
    "alt": "Africa 2100 Foundation team and participants"
  },
  {
    "src": "/images/gallery/beryl-consult-2.webp",
    "width": 1400,
    "height": 1400,
    "category": "outreach",
    "alt": "Children’s Day outreach: “Taking Arts to the Kids on the Street”"
  },
  {
    "src": "/images/gallery/booktopia-book-chat.webp",
    "width": 1400,
    "height": 787,
    "category": "webinars",
    "alt": "Booktopia book chat featuring Dr. Beryl Ehondor"
  },
  {
    "src": "/images/gallery/purple-international-day-of-persons-with-disabilities-poster.webp",
    "width": 1400,
    "height": 1866,
    "category": "outreach",
    "alt": "Love outreach to a school for children with special needs"
  },
  {
    "src": "/images/gallery/iabc-.webp",
    "width": 1080,
    "height": 599,
    "category": "webinars",
    "alt": "IABC talk: Emotional Intelligence in Business Communication"
  },
  {
    "src": "/images/gallery/lagos-state-invitation-to-train.webp",
    "width": 1080,
    "height": 1080,
    "category": "webinars",
    "alt": "Lagos State seminar: Elevating Your Communication Etiquette with Work Leaders"
  },
  {
    "src": "/images/gallery/whatsapp-image-2023-01-19-at-10-02-54-pm.webp",
    "width": 1080,
    "height": 1080,
    "category": "events",
    "alt": "Leadership & Management Conference 2023, “The Experience”"
  },
  {
    "src": "/images/gallery/untitled-3.webp",
    "width": 1200,
    "height": 628,
    "category": "webinars",
    "alt": "Live webinar: Navigating the World of Real Estate Entrepreneurship"
  },
  {
    "src": "/images/gallery/berylconsults-real-estate-webinar.webp",
    "width": 1200,
    "height": 627,
    "category": "webinars",
    "alt": "Webinar: Women Breaking the Glass Ceiling in Real Estate"
  },
  {
    "src": "/images/gallery/image-5.webp",
    "width": 470,
    "height": 394,
    "category": "webinars",
    "alt": "LinkedIn Live: Redefinition of Networking & Conferencing, hosted by Dr. Beryl Ehondor"
  },
  {
    "src": "/images/gallery/leveraging-employee-comm-copy-2.webp",
    "width": 1400,
    "height": 1400,
    "category": "webinars",
    "alt": "IABC webinar: Leveraging Employee Communication in a VUCA Economy"
  },
  {
    "src": "/images/gallery/20220519_133439_0000.webp",
    "width": 1080,
    "height": 1080,
    "category": "outreach",
    "alt": "Outreach appeal: put a smile on the face of a child on the streets"
  },
  {
    "src": "/images/gallery/whatsapp-image-2025-04-18-at-1-34-22e280afpm.webp",
    "width": 1080,
    "height": 810,
    "category": "training",
    "alt": "Group photo after a corporate training programme"
  },
  {
    "src": "/images/gallery/whatsapp-image-2025-05-01-at-8-46-31e280afpm.webp",
    "width": 1280,
    "height": 793,
    "category": "training",
    "alt": "Interactive team training session"
  },
  {
    "src": "/images/gallery/whatsapp-image-2025-05-02-at-8-28-48e280afpm.webp",
    "width": 1080,
    "height": 810,
    "category": "training",
    "alt": "Training cohort outside the CIAR building"
  },
  {
    "src": "/images/gallery/whatsapp-image-2025-05-01-at-4-47-22e280afpm.webp",
    "width": 1080,
    "height": 568,
    "category": "training",
    "alt": "Graduating cohort of a corporate training academy"
  }
];
