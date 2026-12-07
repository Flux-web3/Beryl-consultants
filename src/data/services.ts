/**
 * Service lines. Each entry generates a page at /services/<slug>/ and a card
 * on the home and services pages. Edit, reorder, add or remove freely.
 * TODO(confirm) — wording is a professional starting point, not copied from
 * the previous site; align it with the services Beryl actually offers.
 */

export type Service = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  intro: string;
  capabilities: { title: string; text: string }[];
  outcomes: string[];
  deliverables: string[];
  idealFor: string;
};

export const services: Service[] = [
  {
    slug: 'strategy-advisory',
    title: 'Strategy & Advisory',
    icon: 'target',
    summary: 'Set a clear direction, make better decisions and align leadership around what matters most.',
    intro:
      'Strategy only creates value when it is specific enough to act on. We help leadership teams test assumptions, choose where to play and translate ambition into a focused, funded plan.',
    capabilities: [
      { title: 'Corporate & business strategy', text: 'Market assessment, portfolio choices and a prioritised roadmap with clear owners.' },
      { title: 'Growth & market entry', text: 'Opportunity sizing, go-to-market options and entry plans grounded in evidence.' },
      { title: 'Board & executive advisory', text: 'Independent counsel on critical decisions, investments and governance.' },
      { title: 'Strategic planning facilitation', text: 'Structured workshops that turn debate into decisions and commitments.' },
    ],
    outcomes: [
      'A shared, written strategy leadership can act on',
      'Prioritised initiatives with budgets, owners and milestones',
      'Decision criteria that keep the organisation focused',
    ],
    deliverables: ['Strategic assessment', 'Options appraisal', 'Strategy document & roadmap', 'KPI framework'],
    idealFor: 'Leadership teams facing a pivotal decision, a new planning cycle or stalled growth.',
  },
  {
    slug: 'business-transformation',
    title: 'Business Transformation',
    icon: 'refresh',
    summary: 'Redesign how work gets done to reduce cost, raise quality and deliver change that sticks.',
    intro:
      'Most transformation programmes fail in execution, not design. We combine rigorous diagnosis with hands-on delivery support so improvements are embedded, measured and sustained.',
    capabilities: [
      { title: 'Operating model design', text: 'Structures, roles, governance and decision rights fit for your strategy.' },
      { title: 'Process improvement', text: 'Lean process mapping and redesign to remove waste and delay.' },
      { title: 'Programme & change management', text: 'PMO set-up, delivery governance and stakeholder engagement.' },
      { title: 'Cost & performance optimisation', text: 'Spend analysis and efficiency levers without eroding capability.' },
    ],
    outcomes: [
      'Faster, simpler processes with measurable efficiency gains',
      'Clear accountability and governance for delivery',
      'Teams equipped to sustain improvements after we leave',
    ],
    deliverables: ['Current-state diagnostic', 'Target operating model', 'Implementation plan', 'Benefits tracking'],
    idealFor: 'Organisations scaling, restructuring or under pressure to do more with less.',
  },
  {
    slug: 'digital-technology',
    title: 'Digital & Technology',
    icon: 'cpu',
    summary: 'Choose and implement technology that serves the business — not the other way round.',
    intro:
      'We help organisations cut through vendor noise, modernise systems pragmatically and adopt data and AI where they create genuine value.',
    capabilities: [
      { title: 'Digital strategy & roadmaps', text: 'Technology priorities linked directly to business outcomes.' },
      { title: 'Systems selection & implementation', text: 'Requirements, vendor evaluation and delivery assurance.' },
      { title: 'Data & AI enablement', text: 'Data foundations, reporting and practical AI use cases with clear ROI.' },
      { title: 'Technology due diligence', text: 'Independent assessment of platforms, teams and technical risk.' },
    ],
    outcomes: [
      'A technology roadmap the board can fund with confidence',
      'Lower delivery risk on critical system changes',
      'Better decisions from trusted, accessible data',
    ],
    deliverables: ['Digital maturity assessment', 'Technology roadmap', 'Vendor shortlist & scoring', 'Delivery assurance reviews'],
    idealFor: 'Teams modernising legacy systems or seeking real value from data and AI.',
  },
  {
    slug: 'finance-risk',
    title: 'Finance, Risk & Compliance',
    icon: 'shield',
    summary: 'Strengthen financial control, manage risk proactively and stay ahead of regulation.',
    intro:
      'Sound financial management and risk discipline protect value and build stakeholder trust. We help you design controls that are robust without slowing the business down.',
    capabilities: [
      { title: 'Financial planning & analysis', text: 'Budgeting, forecasting and performance reporting that drive decisions.' },
      { title: 'Risk management frameworks', text: 'Risk appetite, registers and controls proportionate to your organisation.' },
      { title: 'Regulatory compliance', text: 'Gap assessments and remediation plans against applicable requirements.' },
      { title: 'Internal controls & governance', text: 'Control design, testing and governance structures.' },
    ],
    outcomes: [
      'Reliable forecasts and clearer financial visibility',
      'Risks identified, owned and actively managed',
      'Confidence in front of regulators, auditors and funders',
    ],
    deliverables: ['Risk & control assessment', 'Financial model', 'Compliance gap analysis', 'Governance framework'],
    idealFor: 'Organisations preparing for growth, investment, audit or regulatory change.',
  },
  {
    slug: 'people-organisation',
    title: 'People & Organisation',
    icon: 'users',
    summary: 'Build the leadership, culture and capabilities your strategy depends on.',
    intro:
      'Strategy is delivered by people. We help organisations design effective structures, develop leaders and create cultures where high performance is the norm.',
    capabilities: [
      { title: 'Organisation design', text: 'Structures and role design that support how value is created.' },
      { title: 'Leadership development', text: 'Programmes and coaching for current and emerging leaders.' },
      { title: 'Culture & engagement', text: 'Diagnostics and interventions that shift behaviour, not just slogans.' },
      { title: 'Workforce planning', text: 'Capability mapping and talent plans aligned to future needs.' },
    ],
    outcomes: [
      'Clear roles, spans and accountabilities',
      'Stronger leadership bench and succession pipeline',
      'Higher engagement and retention of key talent',
    ],
    deliverables: ['Organisation diagnostic', 'Structure & role design', 'Leadership programme', 'Capability framework'],
    idealFor: 'Growing or merging organisations, and teams navigating cultural change.',
  },
  {
    slug: 'research-insights',
    title: 'Research & Insights',
    icon: 'chart',
    summary: 'Evidence you can trust — market, customer and policy research that sharpens every decision.',
    intro:
      'Good decisions start with good evidence. We design and deliver research that is methodologically sound, clearly communicated and directly linked to the decisions you face.',
    capabilities: [
      { title: 'Market & competitor research', text: 'Market sizing, competitive landscapes and trend analysis.' },
      { title: 'Customer & stakeholder insight', text: 'Surveys, interviews and journey mapping that reveal real needs.' },
      { title: 'Feasibility studies', text: 'Commercial, operational and financial viability assessments.' },
      { title: 'Monitoring & evaluation', text: 'Frameworks and impact evaluations for programmes and policies.' },
    ],
    outcomes: [
      'Decisions grounded in robust, current evidence',
      'Clear insight into customers, markets and stakeholders',
      'Credible reporting for boards, funders and partners',
    ],
    deliverables: ['Research design', 'Data collection & analysis', 'Insight report', 'Executive briefing'],
    idealFor: 'Organisations entering new markets, launching offerings or demonstrating impact.',
  },
];

export const engagementModels = [
  {
    title: 'Project engagements',
    icon: 'file',
    text: 'A defined scope, timeline and set of deliverables — ideal for strategy reviews, diagnostics and studies.',
  },
  {
    title: 'Advisory retainers',
    icon: 'handshake',
    text: 'Ongoing access to senior advisers for leadership teams who want a trusted sounding board.',
  },
  {
    title: 'Embedded support',
    icon: 'rocket',
    text: 'Experienced consultants working alongside your team to lead or accelerate delivery.',
  },
];
