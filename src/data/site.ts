/**
 * ---------------------------------------------------------------------------
 *  SITE CONFIGURATION: the single place to edit company facts.
 * ---------------------------------------------------------------------------
 *  Content below was migrated from the previous beryl-consults.com website
 *  (December 2026). Optional fields left empty ('' or []) are hidden
 *  automatically, so nothing placeholder-like is ever shown to visitors.
 */

export const site = {
  name: 'Beryl Consults',
  legalName: 'BERYL CONSULTS',
  tagline: 'Strategic Communication. Purposeful Leadership. Enduring Legacy.',
  motto: 'We Train. We Write. We Coach. We Transform.',
  closingLine: 'Let’s Build Culture. Shape Communication. Capture Legacy.',
  description:
    'Beryl Consults helps leaders communicate clearly, lead confidently and build thriving cultures through strategic communication, training and legacy writing.',
  url: 'https://www.beryl-consults.com',
  credentials: ['Registered with CAC', 'Member of IABC'],

  contact: {
    email: 'berylconsultng@gmail.com',
    phone: '+234 803 350 6767',
    whatsapp: '2348033506767', // digits only, with country code
    address: ['Lagos 105151', 'Nigeria'],
    hours: 'Monday to Friday, 9:00\u00a0am to 5:00\u00a0pm',
    hoursNote: 'Closed Saturday & Sunday',
    responseTime: 'WhatsApp or email, your choice. We respond within one business day.',
  },

  social: {
    instagram: 'https://www.instagram.com/berylconsultsng/',
    linkedin: 'https://www.linkedin.com/in/beryl-ehondor/', // Principal Consultant's profile
    x: '',
    facebook: '',
  },

  /** Online bookstore (Selar) for Beryl Consults books. Hidden when empty. */
  shopUrl: 'https://selar.com/m/berylconsults',

  /**
   * Contact form delivery. Leave empty to fall back to opening the visitor's
   * email client with the message pre-filled (works with zero backend).
   * To receive submissions directly, paste a form-handler endpoint here
   * (e.g. Formspree / Basin / Netlify Forms) that accepts POSTed form data.
   */
  formEndpoint: '',
} as const;

export const whatsappUrl = (text = 'Hello Beryl Consults, I would like to book a discovery call.') =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** Headline figures, as published on the previous website's About page. */
export const stats: { value: string; label: string }[] = [
  { value: '150+', label: 'Clients served' },
  { value: '10+', label: 'Years of experience' },
  { value: '98%', label: 'Success rate' },
  { value: '5+', label: 'Countries: Nigeria, UK, China, Ghana, Canada' },
];

export type Testimonial = { quote: string; name: string; role: string; image?: string; services?: string[] };

/** Client testimonials, as published on the previous website. */
export const testimonials: Testimonial[] = [
  {
    quote:
      'My legacy book was more than a memoir. It became a leadership tool for my successors, and I have Dr. Beryl to thank for helping me achieve this lifelong dream.',
    name: 'Private Client',
    role: 'Legacy book author',
    services: ['legacy-writing'],
  },
  {
    quote:
      'We asked Beryl Consults for a full rebranding of our company. The name change did wonders. Our business is blossoming and our customers are happy with the brand. Now we are living our brand promise, the best or nothing.',
    name: 'Kouch Auto-Hub Limited',
    role: 'Kouch Investments',
    image: '/images/testimonials/kouch-auto-hub.webp',
    services: ['strategic-communication'],
  },
  {
    quote:
      'I was on the verge of abandoning my PhD. But Dr. Beryl Ehondor came up with strategies to help me navigate the bottlenecks in academia. And now, I’ve defended my thesis and hold a PhD. For anyone who needs clarity around communication spheres and research, she is great at it!',
    name: 'Ubong-Abasi Usoroh',
    role: 'PhD Scholar, Pan-Atlantic University',
    image: '/images/testimonials/ubong-abasi-usoroh.webp',
    services: ['coaching-advisory'],
  },
  {
    quote:
      'Dr. Beryl is the Business Development and Communications Consultant every business owner needs to have on their team. She makes running a business quite easy with her superb communication skills. I have stepped up my game to get A-grade clients for my company.',
    name: 'Adanma Ezeh',
    role: 'Vassistant Enterprises',
    services: ['strategic-communication', 'coaching-advisory'],
  },
  {
    quote:
      'I used to lack confidence. Now, I’m bold enough to speak to anyone about my business and this has positively impacted my business.',
    name: 'Chigozie Uchendu',
    role: 'Owner, Arc-view Investment Limited',
    services: ['academy-training', 'coaching-advisory'],
  },
  {
    quote:
      'Leadership Challenge Foundation is my NGO for artisans and MSMEs. I always had a challenge with focusing on one thing at a time. Several consultations with Beryl Consults helped with a strategic direction for the NGO. We have retained her service too.',
    name: 'Joy Success-Ikpe',
    role: 'Leadership Challenge Foundation',
    services: ['coaching-advisory'],
  },
  {
    quote:
      'I run Solid and Basic Concept. Meeting Dr. Beryl birthed the vision for the company. It helped me in strategic planning, management and business negotiations.',
    name: 'Japheth Al-Krumeh',
    role: 'Solid and Basic Concept',
    services: ['coaching-advisory'],
  },
  {
    quote:
      'Academic writing and research were not exactly my strengths. Beryl advised me against taking the easy route; the PhD route may have its rigours, but it’s worth it in the end. Beryl helps from the heart. Thanks to her, I am 70% done.',
    name: 'Nnamdi Otuonye',
    role: 'Creative & Marketing Communications Director, Prolific VFX',
    services: ['coaching-advisory'],
  },
  {
    quote:
      'I consulted Dr. Beryl at a critical point in my academic journey. I was at a crossroad and needed feedback on my ideas from a professional point of view. Consulting her was the best decision I made; it resolved my dilemma promptly.',
    name: 'Deborah M.',
    role: 'Media professional',
    services: ['coaching-advisory'],
  },
];

export type TeamMember = {
  name: string;
  /** Letters shown after the name on the team page and founder blocks, e.g. 'PhD, SCMP'. */
  postNominals?: string;
  /** Position line shown above the name on the team page. */
  title?: string;
  role: string;
  /** One-sentence introduction used in the founder blocks on the home and About pages. */
  summary?: string;
  photo?: string;
  linkedin?: string;
  credentials?: string[];
  bio: string[];
  quote?: string;
};

/** Team, as published on the previous website's “Meet Our Dynamic Team” page. */
export const team: TeamMember[] = [
  {
    name: 'Dr. Beryl A. Ehondor',
    postNominals: 'PhD, SCMP, RSV',
    title: 'Founder & Principal Consultant, Beryl Consults',
    role: 'Strategic Communications Adviser · Registered Estate Surveyor & Valuer · Academic · Leadership Development Consultant',
    summary:
      'Strategic communications adviser, academic, registered Estate Surveyor and Valuer, author and leadership development consultant with over 16 years of experience across communication, leadership, business development and the built environment.',
    photo: '/images/team/beryl-ehondor.webp',
    linkedin: 'https://www.linkedin.com/in/beryl-ehondor/',
    credentials: [
      'PhD, Media & Communication',
      'SCMP, IABC certified',
      'Registered Estate Surveyor & Valuer',
      'Academy Director, Knight Frank Nigeria Academy',
      'IABC Africa Region Board',
      'Adjunct Faculty, Pan-Atlantic University',
      'Member, NIESV & NIPR',
      '18+ peer-reviewed publications',
    ],
    bio: [
      'Dr. Beryl A. Ehondor is a strategic communications adviser, academic, registered Estate Surveyor and Valuer, author and leadership development consultant with over 16 years of experience at the intersection of strategic communication, organisational leadership, business development and the built environment. As Founder and Principal Consultant of Beryl Consults, she advises organisations and senior executives on strategic communication, corporate positioning, reputation management, leadership development and institutional capacity building.',
      'She holds a PhD in Media and Communication from Pan-Atlantic University, where she is Adjunct Faculty, and is a Strategic Communication Management Professional (SCMP) certified by the International Association of Business Communicators (IABC). She also holds a Postgraduate Diploma in Teacher Education, a Mini-MBA from Tekedia Institute and a Research Leadership Certificate from Birmingham City University, and is a member of the Nigerian Institution of Estate Surveyors and Valuers (NIESV) and the Nigerian Institute of Public Relations (NIPR). She serves on the IABC Africa Region Board as Senior Coordinator, Membership; as Nigeria Country Lead for Africa 2100, supporting mentorship and cross-border collaboration among emerging business leaders; as consultant and Academy Director for Knight Frank Nigeria Academy; and as pioneer Director of Academics for the proposed NIESV College of Estate Management.',
      'A published researcher with over 18 peer-reviewed publications, she works on AI and strategic communication, communication ethics and governance, organisational change, digital communication and the built environment, turning scholarship into practical insight for executives and industry. She combines a researcher’s analysis, an estate surveyor’s professional grounding and a communications adviser’s strategic insight, driven by the conviction that effective communication is fundamental to leadership, institutional trust and sustainable organisational value.',
    ],
    quote: 'Communication is not merely about what organisations say. It is about how they lead, build trust, shape culture and create lasting value.',
  },
  {
    name: 'Ikenna Nduaguibe, CPA, CA',
    role: 'Financial Consultant · Strategic Advisor',
    photo: '/images/team/ikenna-nduaguibe.webp',
    credentials: ['CPA, CA (Canada)', 'ACA (ICAN, Nigeria)', 'Formerly KPMG Canada & PwC'],
    bio: [
      'Ikenna Nduaguibe is a highly experienced financial professional with deep expertise across corporate, entrepreneurial and individual finance. A Chartered Professional Accountant (CPA, CA) in Canada and an Associate Chartered Accountant (ICAN) in Nigeria, he brings a global perspective and strategic depth to financial advisory.',
      'Currently a Client Partner at Diligent, Ikenna is known for delivering data-driven insights that support client success and business growth. His previous roles as Senior Manager at KPMG Canada and Manager at PwC equipped him with a robust skill set in internal and external audits, financial reporting, technical accounting and risk management.',
    ],
  },
  {
    name: 'Adanma Miracle Ezeh',
    role: 'Communications Strategist · Project Manager',
    photo: '/images/team/adanma-ezeh.webp',
    credentials: ['BSc Political Science, University of Lagos', 'Digital Marketing (Google)', 'Business Management (Tekedia Institute)', 'Leadership Development (Afara Institute)'],
    bio: [
      'Adanma Miracle Ezeh is a dynamic Communications Strategist and Project Manager who brings a unique blend of strategic thinking and creative execution.',
      'With a keen eye for compelling storytelling, Miracle designs and implements communication strategies that engage, inform and inspire. Her work spans digital campaigns, community engagement and narrative development, often centred on empowering youth, women and grassroots movements.',
    ],
  },
  {
    name: 'Chinenye Abuka Nwachukwu',
    role: 'Executive Virtual Assistant · Operations Specialist',
    photo: '/images/team/chinenye-nwachukwu.webp',
    credentials: ['13+ years’ experience', 'Law graduate', 'Certified in Virtual Assistance & Customer Service'],
    bio: [
      'Chinenye Abuka Nwachukwu is a seasoned Executive Virtual Assistant with over 13 years of experience streamlining operations and elevating client experiences. Known for bringing structure and calm to fast-paced environments, she blends meticulous attention to detail with warm, empathetic communication.',
      'A Law graduate with certifications in Virtual Assistance, Customer Service, Data Entry and Tech Support, Chinenye excels at supporting founders and teams behind the scenes: the “calm in chaos” that delivers clarity, consistency and excellence.',
    ],
  },
];

/** Organisations featured on the previous website’s “Clients and Success Stories”. */
export const clients: { name: string; url?: string }[] = [
  { name: 'Knight Frank Nigeria', url: 'https://www.knightfrank.com.ng/' },
  { name: 'Lagos State Government', url: 'https://information.lagosstate.gov.ng/' },
  { name: 'UUBO', url: 'https://uubo.org' },
  { name: 'Newcross Exploration & Production', url: 'https://newcross.com/' },
  { name: 'Arc-view Investment', url: 'https://arcviewinvestment.com' },
  { name: 'Kouch Auto-Hub' },
];

export type NavItem = { label: string; href: string; icon: string };

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'About', href: '/about/', icon: 'info' },
  { label: 'Services', href: '/services/', icon: 'layers' },
  { label: 'Our team', href: '/team/', icon: 'users' },
  { label: 'Insights', href: '/blog/', icon: 'pen' },
  { label: 'Gallery', href: '/gallery/', icon: 'image' },
  { label: 'Contact', href: '/contact/', icon: 'mail' },
];
