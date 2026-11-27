export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'PKR';

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  spanClass: string;
  image?: string;
  imageAlt?: string;
}

export interface CaseStudyItem {
  id: string;
  category: 'software' | 'chatbot' | 'web';
  categoryLabel: string;
  region: string;
  title: string;
  metricValue: string;
  metricContext: string;
  summary: string;
  stack: string;
  image: string;
  imageAlt: string;
}

export interface PackageTier {
  id: string;
  name: string;
  timeline: string;
  summary: string;
  recommended?: boolean;
  prices: Record<CurrencyCode, string>;
  features: string[];
  defaultServices: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
}

export interface ArticleItem {
  id: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  title: string;
  excerpt: string;
  linkedService: string;
  pricingNote: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export const CONTACT_INFO = {
  brandName: 'Korsen AI',
  founderName: 'Muhammad Ibrahim',
  founderTitle: 'Founder & Principal AI Architect',
  whatsappDigits: '923371825644',
  whatsappDisplay: '+92 337 1825644',
  email: 'ibrhimkhan3965@gmail.com',
  locationNote: 'Global Remote Delivery · Operating Worldwide',
};

export const FOUNDER_IMAGE = '/src/assets/images/founder_portrait_1795759406109.jpg';

export const HERO_METRICS = [
  { value: '42+', label: 'Production AI systems shipped' },
  { value: '14', label: 'Countries served across UK, EU, UAE & US' },
  { value: '< 1.8s', label: 'Median autonomous agent response time' },
  { value: '7–14 Days', label: 'Typical concept to live deployment' },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'ai-software',
    number: '01.',
    title: 'Custom AI Software & Workflow Platforms',
    subtitle: 'Bespoke operational systems & internal tools',
    description:
      'Full-stack AI applications engineered around your exact business rules. We build document processors, automated quotation engines, data pipelines, and multi-user dashboards.',
    deliverables: ['Custom Admin Dashboards', 'Document & Data Parsing', 'REST & Webhook APIs'],
    spanClass: 'lg:col-span-2',
    image: '/src/assets/images/showcase_ai_software_1795759406661.jpg',
    imageAlt: 'Enterprise AI workflow software displayed on a studio monitor',
  },
  {
    id: 'ai-chatbots',
    number: '02.',
    title: '24/7 AI Chatbots & Sales Agents',
    subtitle: 'WhatsApp, Web & CRM lead qualification',
    description:
      'Multilingual conversational agents trained on your catalog, pricing, and policies to answer client inquiries, qualify buyers, and book appointments automatically.',
    deliverables: ['WhatsApp & Web Deployment', 'Direct Calendar Booking', 'CRM Lead Sync'],
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'ai-websites',
    number: '03.',
    title: 'High-Converting Websites & Web Platforms',
    subtitle: 'Brand design built for international buyers',
    description:
      'Precision-crafted marketing websites, SaaS storefronts, and client portals designed to establish immediate authority and convert visitors into paid orders.',
    deliverables: ['Responsive Architecture', 'Conversion Copy & UX', 'Order & Payment Flows'],
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'ai-automation',
    number: '04.',
    title: 'End-to-End Enterprise AI Integration',
    subtitle: 'Connecting software, agents & revenue operations',
    description:
      'We connect your website, AI support agents, internal software, email alerts, and invoicing into one unified system with clean human oversight.',
    deliverables: ['Payment & Invoice Triggers', 'Custom Model Tuning', 'Ongoing Maintenance'],
    spanClass: 'lg:col-span-2',
    image: '/src/assets/images/showcase_ai_chatbot_1795759406984.jpg',
    imageAlt: 'Conversational AI assistant interface running on a studio laptop',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'meridian-ops',
    category: 'software',
    categoryLabel: 'AI Software',
    region: 'Europe & GCC',
    title: 'Meridian Freight & Dispatch Automation',
    metricValue: '-64% Manual Dispatch Time',
    metricContext: 'Measured across 1,400 monthly shipments in 90 days',
    summary:
      'Replaced spreadsheet quoting and manual invoice checking with a custom AI extraction platform and real-time operator console.',
    stack: 'TypeScript · Custom AI Pipelines · Automated Reporting',
    image: '/src/assets/images/showcase_ai_software_1795759406661.jpg',
    imageAlt: 'Meridian Freight AI operations software interface',
  },
  {
    id: 'alnoor-agent',
    category: 'chatbot',
    categoryLabel: 'AI Chatbot',
    region: 'United Kingdom & UAE',
    title: 'Al-Noor Medical & Aesthetics Booking Agent',
    metricValue: '+140% Qualified Consultations',
    metricContext: 'Sustained over 4 months across WhatsApp and Web chat',
    summary:
      'Deployed a bilingual English and Arabic AI intake agent that answers treatment questions, checks practitioner availability, and confirms bookings.',
    stack: 'WhatsApp Business API · Conversational AI · Calendar Sync',
    image: '/src/assets/images/showcase_ai_chatbot_1795759406984.jpg',
    imageAlt: 'Al-Noor AI booking assistant interface',
  },
  {
    id: 'vespera-web',
    category: 'web',
    categoryLabel: 'Brand Website',
    region: 'North America',
    title: 'Vespera Commercial Architecture Platform',
    metricValue: '3.4x Paid Retainer Inquiries',
    metricContext: 'Within 60 days of international brand relaunch',
    summary:
      'Redesigned the firm’s flagship web presence with an interactive project scope estimator that routes qualified commercial briefs directly to partners.',
    stack: 'React · Brand System · Interactive Scope Engine',
    image: '/src/assets/images/showcase_ai_web_1795759406509.jpg',
    imageAlt: 'Vespera luxury architectural website on desktop and tablet',
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: 'starter-web',
    name: 'Brand Website & Lead Engine',
    timeline: '7-Day Delivery',
    summary: 'For founders and businesses ready to establish international authority and capture direct client orders.',
    prices: {
      USD: '$490',
      GBP: '£385',
      EUR: '€450',
      PKR: '₨135,000',
    },
    features: [
      'Custom responsive brand design (no generic templates)',
      'Conversion-focused structure with interactive order brief',
      'Direct WhatsApp & Email lead routing',
      'SEO metadata, fast load speeds & analytics setup',
      '14 days post-launch technical support',
    ],
    defaultServices: ['High-Converting Brand Website'],
  },
  {
    id: 'growth-ai',
    name: 'AI Chatbot + Website System',
    timeline: '10–14 Day Delivery',
    summary: 'Our most ordered system: a flagship website paired with a trained 24/7 AI sales and booking agent.',
    recommended: true,
    prices: {
      USD: '$1,150',
      GBP: '£900',
      EUR: '€1,060',
      PKR: '₨320,000',
    },
    features: [
      'Everything in Brand Website & Lead Engine',
      'Custom-trained AI chatbot (Web + WhatsApp integration)',
      'Automated lead qualification & appointment booking',
      'Multilingual support (English, Urdu, Arabic & European)',
      '30 days optimization & prompt refinement',
    ],
    defaultServices: ['High-Converting Brand Website', '24/7 AI Chatbot & Agent'],
  },
  {
    id: 'enterprise-software',
    name: 'Custom AI Software & Automation',
    timeline: '2–4 Week Delivery',
    summary: 'Full-stack AI software, SaaS products, and custom internal automation engineered end-to-end.',
    prices: {
      USD: '$2,400+',
      GBP: '£1,890+',
      EUR: '€2,220+',
      PKR: '₨665,000+',
    },
    features: [
      'Bespoke AI software architecture & multi-role database',
      'Custom LLM workflows, document parsing & API integrations',
      'Executive analytics dashboard & payment billing hooks',
      'Full source code ownership & deployment handoff',
      'Dedicated priority Slack / WhatsApp engineering channel',
    ],
    defaultServices: ['Custom AI Software', 'Full AI Automation'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Before working with Ibrahim, our support team lost international inquiries overnight. His AI booking agent now qualifies leads and books calls before morning.',
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director',
    organization: 'Crescent Logistics Dubai',
  },
  {
    id: 't2',
    quote:
      'We needed an agency-grade web platform and custom internal quotation software in under three weeks. Korsen AI delivered cleanly on schedule with zero hand-holding.',
    name: 'Hannah Lindqvist',
    role: 'Head of Operations',
    organization: 'Nordic Trade Advisory',
  },
];

export const SERVICE_OPTIONS = [
  'Custom AI Software',
  '24/7 AI Chatbot & Agent',
  'High-Converting Brand Website',
  'Full AI Automation',
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'ai-sales-agents',
    category: 'AI Chatbots & Agents',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    author: 'Muhammad Ibrahim',
    title: 'How 24/7 AI Sales & Booking Agents Capture Global Revenue While Your Team Sleeps',
    excerpt:
      'International buyers expect answers in seconds—not the next business morning. Here is how trained WhatsApp and web agents qualify inquiries and confirm bookings automatically.',
    linkedService: '24/7 AI Chatbot & Agent',
    pricingNote: 'Scoped based on channels (Web, WhatsApp, CRM), languages, and custom booking integrations.',
    image: '/src/assets/images/article_ai_agents_1795760678180.jpg',
    imageAlt: 'Executive workspace showing automated AI customer workflow and booking diagrams',
    sections: [
      {
        heading: 'Why response delay costs international contracts',
        body: 'When a prospect in London, Dubai, or New York visits your business website or sends a WhatsApp message outside local office hours, waiting six hours for a human reply means losing the lead to a faster competitor. Traditional rule-based bots frustrate buyers with rigid menus and dead-end forms.',
      },
      {
        heading: 'Trained on your real pricing, services, and policies',
        body: 'At Korsen AI, every conversational agent is engineered around your verified catalog, service packages, FAQs, and scheduling rules. It responds naturally in English, Urdu, Arabic, or European languages, collects project requirements, and routes qualified buyers straight into your calendar or WhatsApp pipeline.',
      },
      {
        heading: 'Transparent investment matched to business scale',
        body: 'Pricing depends directly on deployment scope—whether you need a focused web inquiry assistant or a full omnichannel WhatsApp + CRM + automated quotation agent. Every build is delivered cleanly with testing and post-launch tuning included.',
      },
    ],
    takeaways: [
      'Sub-2-second responses across Web and WhatsApp 24 hours a day',
      'Automatic lead scoring, appointment booking, and CRM logging',
      'Zero generic hallucinations—strictly grounded in your business data',
    ],
  },
  {
    id: 'custom-ai-software',
    category: 'AI Software Engineering',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    author: 'Muhammad Ibrahim',
    title: 'Why Custom AI Software Outperforms Fragmented Off-the-Shelf Tools',
    excerpt:
      'Growing companies waste hours copying data between spreadsheets, PDFs, and disconnected subscriptions. Bespoke AI software turns manual operations into one owned platform.',
    linkedService: 'Custom AI Software',
    pricingNote: 'Quoted transparently by workflow complexity, user roles, database scale, and third-party APIs.',
    image: '/src/assets/images/article_software_architecture_1795760679501.jpg',
    imageAlt: 'Software engineering workstation showing dark-mode AI system architecture diagrams',
    sections: [
      {
        heading: 'The hidden cost of stitched-together SaaS subscriptions',
        body: 'Many businesses pay thousands every year for five separate software tools that still require staff to manually download invoices, summarize client files, and update status trackers. That manual friction slows delivery and introduces costly human errors.',
      },
      {
        heading: 'Purpose-built AI software engineered for your workflow',
        body: 'We architect complete full-stack software platforms—from AI document extraction and automated client quoting engines to multi-role executive dashboards and billing portals. You own the system outright without paying escalating per-seat licensing fees as your team expands.',
      },
      {
        heading: 'Engineered for security, speed, and long-term ownership',
        body: 'Because every business operates differently, software pricing reflects your exact technical requirements—user roles, database structure, AI pipeline volume, and payment or ERP integrations—outlined clearly in a fixed milestone roadmap before coding begins.',
      },
    ],
    takeaways: [
      'Full source code and platform ownership with zero per-seat lock-in',
      'Automated document parsing, report generation, and API sync',
      'Role-based dashboards tailored to operators, managers, and clients',
    ],
  },
  {
    id: 'brand-authority-pricing',
    category: 'Brand Design & Pricing',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    author: 'Muhammad Ibrahim',
    title: 'Brand Authority & Fair Pricing: What Makes International Clients Place an Order',
    excerpt:
      'International buyers judge technical capability within seconds of opening your website. Clean architectural design, clear proof, and honest scope pricing turn visitors into clients.',
    linkedService: 'High-Converting Brand Website',
    pricingNote: 'Flexible tiered options from flagship launch websites to full enterprise systems.',
    image: '/src/assets/images/article_brand_pricing_1795760679579.jpg',
    imageAlt: 'Travertine conference table with modern corporate website layout and brand identity lookbooks',
    sections: [
      {
        heading: 'First impressions determine whether high-value buyers inquire',
        body: 'Global clients comparing agencies look immediately for clarity, visual restraint, and concrete proof of engineering skill. Cluttered templates and vague claims signal low reliability—while a disciplined brand system builds immediate confidence.',
      },
      {
        heading: 'Why pricing reflects engineering depth and business return',
        body: 'A simple landing presence requires far less architecture than an integrated AI platform with automated booking, multi-currency ordering, and custom software pipelines. Pricing each build strictly according to its real scope ensures fair value for startups and full engineering rigor for enterprise clients.',
      },
      {
        heading: 'Every element built to guide the visitor toward action',
        body: 'From crisp typography and studio-grade visuals to frictionless WhatsApp and email order capture, every website we deliver is structured to convert serious business traffic into confirmed projects.',
      },
    ],
    takeaways: [
      'International corporate aesthetic tailored for UK, US, EU & GCC buyers',
      'Scope-based pricing in USD, GBP, EUR, or PKR with clear deliverables',
      'Direct lead capture connected straight to WhatsApp and email',
    ],
  },
];

