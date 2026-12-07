/**
 * Service lines. Each entry generates a page at /services/<slug>/ and a card
 * on the home and services pages. Based on the “What We Do” and “Our
 * Services” content of the previous website.
 */

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  headline: string;
  summary: string;
  intro: string;
  capabilities: { title: string; text: string }[];
  outcomes: string[];
  forWhom: string[];
};

export const services: Service[] = [
  {
    slug: 'strategic-communication',
    title: 'Strategic Communication Advisory',
    shortTitle: 'Strategic Communication',
    icon: 'megaphone',
    headline: 'Strategic messaging that builds trust and drives results',
    summary:
      'We help organisations and executives communicate with clarity — internally and externally — through strategy, executive messaging, branding and reputation.',
    intro:
      'Clear communication is a leadership advantage. We help organisations align their people around a shared story and help executives speak with clarity, credibility and confidence — to staff, stakeholders and the public.',
    capabilities: [
      { title: 'Internal communications strategy', text: 'Staff alignment and culture building, so everyone understands where the organisation is going and why.' },
      { title: 'External stakeholder engagement', text: 'Messaging and engagement that strengthen brand clarity and public trust.' },
      { title: 'Executive messaging & speechwriting', text: 'Speeches, keynotes and executive communications that sound like you — at your best.' },
      { title: 'Thought leadership & reputation', text: 'Visibility strategies that position leaders as credible voices in their industry.' },
      { title: 'Personal brand strategy', text: 'Profile development and personal branding for senior executives and founders.' },
      { title: 'Business communications audit', text: 'An independent review of how your organisation communicates — and where it can improve.' },
    ],
    outcomes: ['Teams aligned around a clear, shared narrative', 'Leaders who communicate with confidence and credibility', 'A stronger brand and reputation with every audience'],
    forWhom: ['Executives & business leaders', 'Corporate communications & HR teams', 'Brands going through change or rebranding'],
  },
  {
    slug: 'academy-training',
    title: 'Academy Design, Facilitation & Team Training',
    shortTitle: 'Academy & Team Training',
    icon: 'graduation',
    headline: 'Building stronger teams, smarter systems and sustainable growth',
    summary:
      'End-to-end design and facilitation of corporate training academies, plus workshops and team training that strengthen communication, writing and service delivery.',
    intro:
      'We design and run learning that changes how people work. From full corporate academies to focused workshops, our programmes build the communication, writing and service skills that teams use every day.',
    capabilities: [
      { title: 'Corporate training academies', text: 'End-to-end development and facilitation of in-house academies — from curriculum design to delivery.' },
      { title: 'Team training', text: 'Programmes that strengthen team bonding, communication, business writing and service delivery.' },
      { title: 'Workshop facilitation', text: 'Engaging workshops on branding, leadership, communication and more.' },
      { title: 'Engagement coaching', text: 'Support for goal-setting, mindset shifts and professional growth.' },
      { title: 'Mentoring programmes', text: 'Structured mentoring for emerging talent, women in leadership and youth initiatives.' },
    ],
    outcomes: ['A repeatable training system your organisation owns', 'Teams that communicate and serve customers better', 'Higher engagement, confidence and productivity'],
    forWhom: ['HR and learning & development leaders', 'Growing organisations building internal capability', 'Public institutions, NGOs and associations'],
  },
  {
    slug: 'legacy-writing',
    title: 'Legacy Projects & Executive Writing',
    shortTitle: 'Legacy & Executive Writing',
    icon: 'book',
    headline: 'Your story, strategically told',
    summary:
      'We help leaders turn their stories into lasting assets — legacy books, biographies, ghostwritten memoirs and thought-leadership content.',
    intro:
      'Your experience is an asset. We help leaders capture their journey, leadership and vision in work that informs successors, inspires teams and stands the test of time. From brainstorming to final manuscript, we guide the entire writing journey with strategy and care.',
    capabilities: [
      { title: 'Legacy books', text: 'Books that document your journey, leadership philosophy and vision for those who come after you.' },
      { title: 'Biographies & memoirs', text: 'Carefully researched and beautifully written life stories.' },
      { title: 'Ghostwriting', text: 'Memoirs, articles, opinion pieces and impact reports — written in your voice.' },
      { title: 'Thought-leadership content', text: 'Articles and long-form content that share your expertise with the world.' },
    ],
    outcomes: ['A finished, professional manuscript you are proud of', 'A leadership tool for successors and teams', 'An enduring record of your contribution'],
    forWhom: ['Founders, CEOs and senior executives', 'Family businesses and institutions marking milestones', 'Leaders preparing for succession or retirement'],
  },
  {
    slug: 'coaching-advisory',
    title: 'Coaching, Advisory & Events',
    shortTitle: 'Coaching & Advisory',
    icon: 'compass',
    headline: 'Clarity for leaders navigating growth or transition',
    summary:
      'Coaching for business leaders and entrepreneurs, general consulting, research guidance and conference planning — practical support at critical moments.',
    intro:
      'Sometimes what a leader needs most is a trusted, experienced thinking partner. We coach business leaders, entrepreneurs and researchers through growth, transition and tough decisions — and help organisations plan conferences and events that leave a mark.',
    capabilities: [
      { title: 'Leadership & entrepreneur coaching', text: 'One-to-one coaching for leaders navigating growth, transition, strategy and negotiation.' },
      { title: 'General consulting', text: 'Strategic direction for businesses, NGOs and MSMEs — focused on what matters most.' },
      { title: 'Research & academic guidance', text: 'Clarity on research, communication and academic writing for postgraduate scholars.' },
      { title: 'Conference planning & resources', text: 'Planning, content and resources for conferences and memorable events.' },
    ],
    outcomes: ['Clear strategic direction and priorities', 'Greater confidence to lead, pitch and negotiate', 'Momentum on goals that had stalled'],
    forWhom: ['Entrepreneurs and MSME owners', 'NGO and social-impact leaders', 'Postgraduate researchers and academics'],
  },
];

/** “What Sets Us Apart” — from the previous website’s services page. */
export const differentiators = [
  'Several multi-sector publications and a research-driven approach',
  'Proven record of designing corporate academy models for leading firms',
  'Experience across real estate, technology, hospitality and media',
  'Deep commitment to purpose-driven storytelling and impact communication',
  'Personalised, executive-level service backed by systems thinking',
];

/** “What You’ll Benefit” — from the previous website. */
export const benefits = [
  { title: 'Quality service & content', icon: 'sparkles', text: 'Thoughtful, polished work delivered by experienced professionals.' },
  { title: 'Value for time & money', icon: 'clock', text: 'Focused engagements scoped to your needs and timeline.' },
  { title: 'Fulfilled goals & objectives', icon: 'target', text: 'Work measured by the outcomes you set out to achieve.' },
];

export const packages = [
  {
    title: 'Basic',
    icon: 'file',
    text: 'Focused support for a defined need — a workshop, a communications audit, a coaching series or a single writing project.',
  },
  {
    title: 'Premium',
    icon: 'crown',
    text: 'End-to-end, executive-level partnership — academy design, legacy book projects or ongoing advisory with senior attention throughout.',
  },
];
