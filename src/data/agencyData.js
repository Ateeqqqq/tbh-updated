/**
 * Centralized Data & Asset Configuration — The Buzz Media
 * Phase 2: Agency profile, logos, navigation, realistic placeholder metrics & testimonials,
 * founder portrait slot, manifesto philosophy, all 13 core services, and 18 client projects.
 */

export const BRAND_LOGOS = {
  transparent:
    'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia/refs/heads/main/tbm-Photoroom.png',
  simple:
    'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia/refs/heads/main/tbm.png',
};

export const HERO_STUDIO_SLIDES = [
  {
    id: 'studio-team',
    imageUrl: '/images/hero/0xjpgxf184a2.jpg',
    alt: 'The Buzz Media collaborative agency team, screens, and warm natural studio workspace',
  },
  {
    id: 'brand-neon',
    imageUrl: '/images/hero/7604b91c.jpg',
    alt: 'Tactile brand identity, digital screens, packaging, and orange agency neon interior',
  },
  {
    id: 'engineering-desk',
    imageUrl: '/images/hero/input_8c724d_6.jpg',
    alt: 'Tech and engineering collaborative workstation with multi-screens and UI wireframes',
  },
];

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'work', label: 'Work', to: '/work' },
  { id: 'case-studies', label: 'Case Studies', to: '/case-studies' },
  { id: 'blog', label: 'Blog', to: '/blog' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

/**
 * Page-aware header configuration for <SiteHeader />
 * Tailors navigation items, active route matching, and header CTA per route.
 */
export const HEADER_CONFIG_BY_ROUTE = {
  '/': {
    routeBadge: 'Hyderabad Studio',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Book Free Consultation', to: '/contact', variant: 'primary' },
  },
  '/about': {
    routeBadge: 'Founder-Led Story',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Explore Services', to: '/services', variant: 'dark' },
  },
  '/services': {
    routeBadge: 'Services & Packages',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Book Free Consultation', to: '/contact', variant: 'primary' },
  },
  '/work': {
    routeBadge: '18 Live Projects',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Start a Project', to: '/contact', variant: 'primary' },
  },
  '/case-studies': {
    routeBadge: 'Client Case Studies',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Start Your Build', to: '/contact', variant: 'primary' },
  },
  '/blog': {
    routeBadge: 'Founder Insights',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Book Free Consultation', to: '/contact', variant: 'primary' },
  },
  '/contact': {
    routeBadge: 'Direct Inquiry',
    navItems: NAVIGATION_ITEMS,
    cta: { label: 'Call +91 97030 12914', href: 'tel:+919703012914', variant: 'dark' },
  },
};

export const HOME_TEASERS = [
  {
    id: 'teaser-about',
    code: '01 · ABOUT',
    title: 'Founder-Led Studio & 4-Step Process',
    description:
      'Discover how we unite marketing, creative production, websites, apps, ERP, and automation under one Hyderabad roof.',
    ctaLabel: 'Read Our Story',
    to: '/about',
  },
  {
    id: 'teaser-services',
    code: '02 · SERVICES',
    title: '13 Integrated Growth & Tech Services',
    description:
      'From Performance Marketing and Studio Shoots to ERP Software, SEO / AEO / GEO, and WhatsApp Business API.',
    ctaLabel: 'Explore All 13 Services',
    to: '/services',
  },
  {
    id: 'teaser-work',
    code: '03 · WORK',
    title: '18 Live Client Brands & Platforms',
    description:
      'Browse shipped websites, e-commerce stores, SaaS platforms, and regional service brands across industries.',
    ctaLabel: 'View 18 Client Projects',
    to: '/work',
  },
  {
    id: 'teaser-contact',
    code: '04 · CONTACT',
    title: 'Interactive Project Discovery',
    description:
      'Answer 4 quick taps to map your build scope, then send your roadmap straight to WhatsApp or call Hyderabad directly.',
    ctaLabel: 'Start Quick Brief',
    to: '/contact',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@thebuzzm',
    url: 'https://www.instagram.com/thebuzzm/?hl=en',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'LinkedIn',
    url: 'https://www.linkedin.com/company/thebuzzzmedia/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61592806665911',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Ateeqqqq',
    url: 'https://github.com/Ateeqqqq',
  },
];

export const AGENCY_PROFILE = {
  name: 'The Buzz Media',
  shortName: 'TBM',
  tagline: 'Buzz = the attention your brand deserves.',
  heroSubheadline:
    'A founder-led digital growth, creative, and technology agency in Hyderabad. We connect sharp brand positioning, studio-grade production, and custom engineering into practical systems that earn attention and convert.',
  positioning:
    'A founder-led digital growth, creative, and technology agency partnering with ambitious businesses from Hyderabad to global markets.',
  founderVoiceNote:
    'We work directly with founders and operators—combining brand storytelling, conversion-focused web engineering, and measurable growth systems without agency bloat.',
  primaryCtaLabel: 'Book Free Consultation',
  location: {
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    addressLine:
      'Pillar no 209, MQ SPLENDOR, Unit no: 305, 3rd Floor, Rajendra Nagar Rd, Upperpally, Hyderabad, Telangana 500048',
  },
  contact: {
    phones: ['+91 97030 12914'],
    email: 'hello.thebuzzmedia@gmail.com',
    website: 'https://www.thebuzzmedia.co.in/',
    websiteUrl: 'https://www.thebuzzmedia.co.in/',
    instagramHandle: '@thebuzzm',
    instagramUrl: 'https://www.instagram.com/thebuzzm/?hl=en',
  },
};

export const FOUNDER_PROFILE = {
  founderPhoto:
    'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia/refs/heads/main/BG.jpeg',
  cutoutPhoto:
    'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia/refs/heads/main/BG%20less.png',
  photoAlt: 'Founder of The Buzz Media — Hyderabad Digital Growth & Tech Studio',
  role: 'Founder-Led Digital Growth, Creative & Tech Studio',
  locationLabel: 'Hyderabad, India',
  placeholderLabel: 'Founder Portrait Slot',
  directAccessNote:
    'Every strategy call, creative sprint, and product launch is led directly by our core team—never handed off to junior account layers.',
};

export const HERO_PILLARS = [
  { num: '#01', title: 'Websites & Apps', to: '/services?cat=technology' },
  { num: '#02', title: 'SEO / AEO / GEO', to: '/services?cat=growth' },
  { num: '#03', title: 'Performance & Social Media', to: '/services?cat=growth' },
  { num: '#04', title: 'Creative & Automation', to: '/services?cat=automation' },
];

export const PLATFORM_MARKS = [
  { id: 'google', name: 'Google' },
  { id: 'meta', name: 'Meta' },
  { id: 'wordpress', name: 'WordPress' },
  { id: 'wix', name: 'Wix' },
  { id: 'flutter', name: 'Flutter' },
  { id: 'python', name: 'Python / FastAPI' },
];

export const ABOUT_SECTION_DATA = {
  eyebrow: 'About The Buzz Media · Hyderabad',
  headlinePrefix: 'One founder-led team bringing',
  headlineEmphasis: 'growth, creative & technology',
  headlineSuffix: 'under one roof.',
  paragraphs: [
    'Headquartered in Hyderabad, India, The Buzz Media is a founder-led digital growth, creative, and technology agency built for businesses tired of fragmented execution.',
    'Instead of coordinating separate freelancers for performance marketing, content production, websites, mobile apps, ERP and custom software, lead systems, and WhatsApp automation, you partner with one unified team that owns the entire digital journey.',
  ],
  capabilitiesList: [
    'Performance Marketing & Growth',
    'Creative Studio & Brand Production',
    'Websites & Mobile Apps',
    'ERP & Custom Software',
    'Lead & Conversion Systems',
    'WhatsApp Business Automation',
  ],
};

/**
 * Realistic placeholder agency metrics for the dark contrast stats strip.
 * Marked `isPlaceholder: true` so live telemetry/verified figures can replace them cleanly.
 */
export const PLACEHOLDER_METRICS = [
  {
    id: 'metric-launches',
    code: '01 / DELIVERED',
    value: '18+',
    label: 'Live Client Platforms & Brands',
    detail: 'Websites, stores & digital ecosystems shipped across sectors',
    isPlaceholder: true,
  },
  {
    id: 'metric-disciplines',
    code: '02 / CAPABILITIES',
    value: '13',
    label: 'Integrated Growth & Tech Services',
    detail: 'Creative studio, paid media, custom software & automation',
    isPlaceholder: true,
  },
  {
    id: 'metric-roas-lift',
    code: '03 / PIPELINE IMPACT',
    value: '2.8x',
    label: 'Avg. Qualified Inquiry Lift',
    detail: 'Measured across funnel redesigns & paid acquisition sprints',
    isPlaceholder: true,
  },
  {
    id: 'metric-sprint',
    code: '04 / CADENCE',
    value: '14 Days',
    label: 'Typical First-Release Window',
    detail: 'From discovery call to live campaign or staging build',
    isPlaceholder: true,
  },
];

/**
 * Dedicated Search, AEO & GEO Section Data
 * Strictly focused on search & answer discoverability—no invented rankings or traffic claims.
 */
export const SEO_FOCUS_DATA = {
  eyebrow: 'Search, AEO & GEO Architecture',
  headlinePrefix: 'Be the brand buyers find across',
  headlineAccent: 'Google, Maps & AI answers.',
  description:
    'Search behavior has shifted beyond ten blue links. We combine Technical SEO, Local SEO, On-Page & Content Architecture, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) so your brand is structured for both search crawlers and modern AI engines.',
  pillars: [
    {
      id: 'technical-speed',
      index: '01',
      tabLabel: 'Technical & Speed',
      title: 'Technical & Speed Foundations',
      tag: 'CRAWL · CORE WEB VITALS',
      summary:
        'Clean site architecture, fast rendering, canonical hygiene, XML sitemaps, and structured JSON-LD schema so search bots index every key page cleanly.',
      checklist: [
        'Core Web Vitals & mobile speed optimization',
        'Semantic HTML hierarchy & clean URL structure',
        'Indexation, robots, canonicals & JSON-LD schema',
      ],
    },
    {
      id: 'local-map-pack',
      index: '02',
      tabLabel: 'Local & Map Pack',
      title: 'Local & Map Pack Visibility',
      tag: 'HYDERABAD & REGIONAL SEARCH',
      summary:
        'Position your business where nearby high-intent buyers search—aligning Google Business Profile signals, regional landing pages, and consistent location citations.',
      checklist: [
        'Google Business Profile category & service tuning',
        'Location-intent landing pages for Hyderabad & beyond',
        'NAP consistency & local trust signals',
      ],
    },
    {
      id: 'search-intent-content',
      index: '03',
      tabLabel: 'Intent & Content',
      title: 'Search Intent & Content Structure',
      tag: 'ON-PAGE ARCHITECTURE',
      summary:
        'Topic clusters, internal linking, and conversion-focused service pages mapped directly to commercial buyer questions rather than thin keyword filler.',
      checklist: [
        'Commercial & problem-aware keyword mapping',
        'Hub-and-spoke internal linking architecture',
        'Clear headings, meta tags & conversion CTAs',
      ],
    },
    {
      id: 'ai-aeo-geo',
      index: '04',
      tabLabel: 'AI Answer & GEO',
      title: 'AI Answer & GEO Readiness',
      tag: 'AEO · GENERATIVE ENGINE OPT.',
      summary:
        'Structure brand entities, direct Q&A blocks, and authoritative claims so AI assistants and answer engines understand who you serve and cite you accurately.',
      checklist: [
        'Direct-answer FAQ & schema blocks for AEO',
        'Clear entity definitions for AI knowledge graphs',
        'Citation-friendly brand & service positioning (GEO)',
      ],
    },
  ],
};

/**
 * Core Services Showcase — All 13 Services
 */
export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Categories (8)' },
  { id: 'technology', label: 'Websites & ERP' },
  { id: 'app-dev', label: 'App Dev' },
  { id: 'growth', label: 'SEO & Growth' },
  { id: 'creative', label: 'Creative & Studio' },
  { id: 'automation', label: 'WhatsApp & AI' },
];

/**
 * Structured Numbered Service Categories + Package Cards (/services)
 * Covers all 13 integrated capabilities + dedicated App Dev launch packages.
 * Clicking "Tap for pricing" redirects directly to WhatsApp 97030 12914.
 */
export const SERVICE_PACK_GROUPS = [
  {
    id: 'websites',
    number: '01',
    filterKey: 'technology',
    title: 'Websites',
    summary:
      'Editorial corporate websites, landing pages, and e-commerce storefronts engineered for speed, trust, and inbound conversion.',
    indicators: [
      'Website Design & Development',
      'Mobile-first Core Web Vitals',
      'CMS / E-Commerce ready architecture',
    ],
    packages: [
      {
        id: 'web-launchpad',
        name: 'Brand & Landing Launchpad',
        tag: 'STARTER BUILD',
        recommended: false,
        variant: 'light',
        description:
          'Focused multi-section brand site or high-converting campaign landing page built for rapid go-live.',
        scope: [
          'Custom UI/UX & responsive layout',
          'WhatsApp & lead capture routing',
          'On-page SEO baseline & analytics',
        ],
      },
      {
        id: 'web-growth-store',
        name: 'Full Corporate / E-Commerce Flagship',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Complete custom-crafted multi-page site or full-featured D2C storefront designed to convert cold traffic.',
        scope: [
          'Bespoke design system & animations',
          'Catalog, payments or booking flow',
          'Speed optimization & schema setup',
        ],
      },
    ],
  },
  {
    id: 'web-apps-erp',
    number: '02',
    filterKey: 'technology',
    title: 'Web Apps & ERP',
    summary:
      'Custom SaaS platforms, operations portals, and ERP & business software that replace fragmented spreadsheets with clean systems.',
    indicators: [
      'Web Apps & Custom Platforms',
      'ERP & Business Software',
      'FastAPI / MySQL / Firebase backends',
    ],
    packages: [
      {
        id: 'erp-ops-portal',
        name: 'Custom ERP & Operations Portal',
        tag: 'OPERATIONS',
        recommended: false,
        variant: 'light',
        description:
          'Tailored internal dashboards for inventory, billing, team roles, and automated reporting.',
        scope: [
          'Role-based access & audit logs',
          'Billing, stock & CRM pipelines',
          'Structured MySQL / API layer',
        ],
      },
      {
        id: 'saas-custom-platform',
        name: 'Full-Stack Web App / SaaS Platform',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'End-to-end interactive web application, AI parser, or client marketplace engineered to scale.',
        scope: [
          'Custom frontend + REST/FastAPI APIs',
          'Auth, payments & third-party webhooks',
          'Production deployment & monitoring',
        ],
      },
    ],
  },
  {
    id: 'app-dev',
    number: '03',
    filterKey: 'app-dev',
    title: 'App Dev',
    summary:
      'Cross-platform Flutter, Android, and iOS mobile apps shipped cleanly through Play Store and App Store compliance.',
    indicators: [
      'Mobile App Development (Flutter / iOS / Android)',
      'Play Store & App Store launch readiness',
      'Push notifications, analytics & post-launch support',
    ],
    packages: [
      {
        id: 'app-mvp-build',
        name: 'Cross-Platform Mobile App MVP',
        tag: 'FLUTTER · iOS & ANDROID',
        recommended: false,
        variant: 'light',
        description:
          'Single-codebase Flutter application with crisp UI/UX user flows and core backend sync.',
        scope: [
          'UI/UX screens & interactive user flows',
          'REST / Firebase API & auth integration',
          'Core testing across Android & iOS',
        ],
      },
      {
        id: 'app-store-launch',
        name: 'Full App + Play Store & App Store Launch',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Production mobile build covering full store compliance, push/analytics setup, and post-launch care.',
        scope: [
          'Play Store & App Store compliance review',
          'Push notifications & event analytics setup',
          'Post-launch hotfixes & release support',
        ],
      },
    ],
  },
  {
    id: 'seo-aeo-geo',
    number: '04',
    filterKey: 'growth',
    title: 'SEO / AEO / GEO',
    summary:
      'Search visibility engineered for traditional Google rankings, Answer Engine Optimization (AEO), and Generative AI discovery (GEO).',
    indicators: [
      'Technical & Local Hyderabad SEO',
      'Answer Engine structured content',
      'AI-search citation readiness (GEO)',
    ],
    packages: [
      {
        id: 'seo-technical-foundation',
        name: 'Technical SEO & Local Authority Setup',
        tag: 'FOUNDATION',
        recommended: false,
        variant: 'light',
        description:
          'Fix crawlability, page speed, metadata, and local map visibility so high-intent buyers find you first.',
        scope: [
          'Site architecture & Core Web Vitals audit',
          'Google Business & local keyword mapping',
          'Structured JSON-LD schema markup',
        ],
      },
      {
        id: 'seo-aeo-geo-growth',
        name: 'Full SEO + AEO + GEO Search Engine',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Monthly organic growth system built to capture rankings across Google, featured answers, and AI assistants.',
        scope: [
          'Search-intent content clusters & AEO FAQs',
          'GEO entity & brand citation optimization',
          'Monthly rank, traffic & lead reporting',
        ],
      },
    ],
  },
  {
    id: 'performance-growth',
    number: '05',
    filterKey: 'growth',
    title: 'Growth & Paid Media',
    summary:
      'Performance marketing, social media management, and conversion-focused lead generation systems built around real pipeline.',
    indicators: [
      'Performance Marketing & Paid Ads',
      'Lead Generation & Conversion Systems',
      'Social Media Management & Calendars',
    ],
    packages: [
      {
        id: 'social-growth-retainer',
        name: 'Social Media & Lead Funnel Sprint',
        tag: 'CONSISTENT PRESENCE',
        recommended: false,
        variant: 'light',
        description:
          'Monthly editorial grids, Reels distribution, and landing-page routing to turn followers into inquiries.',
        scope: [
          'Monthly content calendar & publishing',
          'Dedicated lead-capture landing flow',
          'CRM / WhatsApp inquiry handoff',
        ],
      },
      {
        id: 'performance-ads-scale',
        name: 'Performance Ads + Conversion System',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Full-funnel Meta & Google ad testing paired with conversion landing pages and unit-economics tracking.',
        scope: [
          'Meta, Google & YouTube campaign setup',
          'Weekly creative hooks & CPA testing',
          'Pixel, CAPI & qualified lead tracking',
        ],
      },
    ],
  },
  {
    id: 'creative-studio',
    number: '06',
    filterKey: 'creative',
    title: 'Creative & Studio',
    summary:
      'Studio-grade shoots, commercial video editing, brand identity, and campaign graphic creatives built to stop the scroll.',
    indicators: [
      'Content Creation & Studio Production',
      'Graphic Design & Brand Creatives',
      'Founder Reels & Product Visuals',
    ],
    packages: [
      {
        id: 'brand-creative-kit',
        name: 'Brand Identity & Ad Creative Kit',
        tag: 'DESIGN SYSTEM',
        recommended: false,
        variant: 'light',
        description:
          'Cohesive visual identity, key visuals, pitch decks, and static/carousel ad packs ready for launch.',
        scope: [
          'Visual system, typography & color kit',
          'Campaign key visuals & social templates',
          'High-converting ad static variations',
        ],
      },
      {
        id: 'studio-shoot-production',
        name: 'Studio Shoot & Video Production Pack',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'End-to-end shoot direction, founder/product reels, commercial cuts, and platform-ready edits.',
        scope: [
          'Script hooks & shoot direction',
          'Product / founder filming & lighting',
          'Motion graphics, captions & color grade',
        ],
      },
    ],
  },
  {
    id: 'whatsapp-ai',
    number: '07',
    filterKey: 'automation',
    title: 'WhatsApp & AI Solutions',
    summary:
      'Official WhatsApp Business API workflows paired with AI-powered creative and video pipelines that multiply output.',
    indicators: [
      'WhatsApp Business API & Automation',
      'AI-Powered Creative & Video Solutions',
      '24/7 automated lead qualification',
    ],
    packages: [
      {
        id: 'ai-creative-pack',
        name: 'AI-Powered Creative & Video Suite',
        tag: 'RAPID CREATIVE',
        recommended: false,
        variant: 'light',
        description:
          'Hybrid AI visual concepts, rapid ad video variations, and localized campaign assets.',
        scope: [
          'AI-assisted product & scene concepts',
          'Multi-hook short-form ad variations',
          'Brand-checked final editorial polish',
        ],
      },
      {
        id: 'whatsapp-api-automation',
        name: 'WhatsApp Business API + Lead Bot',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Official WhatsApp API setup automating instant replies, catalogs, reminders, and CRM sync.',
        scope: [
          'Official Meta WhatsApp API onboarding',
          'Automated lead qualification & menus',
          'Order alerts, reminders & CRM sync',
        ],
      },
    ],
  },
  {
    id: 'strategy-consulting',
    number: '08',
    filterKey: 'growth',
    title: 'Strategy & Consulting',
    summary:
      'Direct founder-level advisory to audit positioning, prioritize channels, and map a practical 90-day growth plan.',
    indicators: [
      'Digital Strategy & Consulting',
      'Brand, Funnel & Tech Stack Audits',
      '90-Day Execution Roadmap',
    ],
    packages: [
      {
        id: 'growth-audit-session',
        name: 'Deep-Dive Digital & Funnel Audit',
        tag: 'ADVISORY',
        recommended: false,
        variant: 'light',
        description:
          'Focused teardown of your current website, ad account, search presence, and conversion leaks.',
        scope: [
          'Full UX, speed & conversion teardown',
          'Ad creative & channel budget review',
          'Prioritized action checklist',
        ],
      },
      {
        id: 'founder-roadmap-retainer',
        name: '90-Day Founder Growth Roadmap',
        tag: 'RECOMMENDED',
        recommended: true,
        variant: 'dark',
        description:
          'Hands-on strategic partnership guiding marketing, creative sprints, and software priorities.',
        scope: [
          'Bi-weekly founder strategy reviews',
          'Channel & creative sprint planning',
          'Tech stack & vendor alignment',
        ],
      },
    ],
  },
];

export const CORE_SERVICES = [
  {
    id: 'performance-marketing',
    index: '01',
    category: 'growth',
    categoryLabel: 'Growth & Search',
    title: 'Performance Marketing & Paid Ads',
    description:
      'Full-funnel Meta, Google, and YouTube ad campaigns structured around unit economics, creative testing, and qualified pipeline—not vanity clicks.',
    deliverables: ['Media Planning', 'Ad Creative Testing', 'ROAS & CPA Tracking'],
  },
  {
    id: 'social-media-management',
    index: '02',
    category: 'growth',
    categoryLabel: 'Growth & Search',
    title: 'Social Media Management',
    description:
      'Consistent editorial calendars, Reels-first distribution, and community management that keep your brand top-of-mind with local and global audiences.',
    deliverables: ['Monthly Content Grids', 'Reels & Short-Form', 'Audience Engagement'],
  },
  {
    id: 'content-creation-studio',
    index: '03',
    category: 'creative',
    categoryLabel: 'Creative & Studio',
    title: 'Content Creation & Studio Production',
    description:
      'Founder-led shoots, product photography, commercial video editing, and storytelling assets crafted for high-retention digital channels.',
    deliverables: ['Brand & Product Shoots', 'Commercial Editing', 'Founder Reels'],
  },
  {
    id: 'graphic-design-brand',
    index: '04',
    category: 'creative',
    categoryLabel: 'Creative & Studio',
    title: 'Graphic Design & Brand Creatives',
    description:
      'Cohesive visual identities, campaign key visuals, pitch decks, and ad creative systems designed to stand out in crowded feeds.',
    deliverables: ['Visual Identity Systems', 'Campaign Key Visuals', 'Packaging & Decks'],
  },
  {
    id: 'website-design-development',
    index: '05',
    category: 'technology',
    categoryLabel: 'Web, Apps & ERP',
    title: 'Website Design & Development',
    description:
      'Fast, mobile-first corporate sites and high-converting e-commerce storefronts engineered with clean architecture and sharp editorial polish.',
    deliverables: ['Custom UI/UX Design', 'Responsive Engineering', 'Speed & Core Web Vitals'],
  },
  {
    id: 'mobile-app-development',
    index: '06',
    category: 'technology',
    categoryLabel: 'Web, Apps & ERP',
    title: 'Mobile App Development',
    description:
      'Cross-platform iOS and Android applications built for customer retention, smooth booking or commerce flows, and reliable backend sync.',
    deliverables: ['iOS & Android Builds', 'User Flow Architecture', 'App Store Readiness'],
  },
  {
    id: 'erp-business-software',
    index: '07',
    category: 'technology',
    categoryLabel: 'Web, Apps & ERP',
    title: 'ERP & Business Software',
    description:
      'Tailored internal dashboards, inventory and billing systems, and operations portals that replace fragmented spreadsheets with clear workflows.',
    deliverables: ['Custom Operations Portals', 'Inventory & Billing', 'Role-Based Dashboards'],
  },
  {
    id: 'web-apps-custom-platforms',
    index: '08',
    category: 'technology',
    categoryLabel: 'Web, Apps & ERP',
    title: 'Web Apps & Custom Platforms',
    description:
      'Interactive SaaS tools, document parsers, client portals, and API-driven web platforms built to scale with real business logic.',
    deliverables: ['Full-Stack Web Apps', 'API Integrations', 'SaaS & Client Portals'],
  },
  {
    id: 'seo-aeo-geo',
    index: '09',
    category: 'growth',
    categoryLabel: 'Growth & Search',
    title: 'SEO / AEO / GEO',
    description:
      'Search visibility built for how people actually discover brands today—combining technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO).',
    deliverables: ['Technical & Local SEO', 'Answer Engine Structure', 'AI Search Readiness'],
  },
  {
    id: 'lead-generation-conversion',
    index: '10',
    category: 'growth',
    categoryLabel: 'Growth & Search',
    title: 'Lead Generation & Conversion Systems',
    description:
      'High-intent landing pages, multi-step qualification forms, and CRM routing designed to turn ad and organic traffic into booked conversations.',
    deliverables: ['Dedicated Landing Pages', 'Lead Qualification Flows', 'CRM Pipeline Routing'],
  },
  {
    id: 'whatsapp-business-automation',
    index: '11',
    category: 'automation',
    categoryLabel: 'Automation & AI',
    title: 'WhatsApp Business API & Automation',
    description:
      'Official WhatsApp Business API workflows for instant lead responses, catalog sharing, appointment reminders, and automated follow-ups.',
    deliverables: ['Official API Setup', 'Automated Follow-Ups', 'Lead & Order Alerts'],
  },
  {
    id: 'ai-creative-video',
    index: '12',
    category: 'automation',
    categoryLabel: 'Automation & AI',
    title: 'AI-Powered Creative & Video Solutions',
    description:
      'Practical AI-assisted visual production, ad variations, and rapid video conceptualization that expand creative output without sacrificing brand taste.',
    deliverables: ['AI Visual Concepts', 'Rapid Ad Variations', 'Hybrid Video Workflows'],
  },
  {
    id: 'digital-strategy-consulting',
    index: '13',
    category: 'growth',
    categoryLabel: 'Growth & Search',
    title: 'Digital Strategy & Consulting',
    description:
      'Direct founder-level advisory to audit your positioning, prioritize channels, align budgets, and map a realistic 90-day digital growth roadmap.',
    deliverables: ['Brand & Funnel Audits', '90-Day Growth Roadmap', 'Founder Advisory'],
  },
];

/**
 * Interactive Multi-Step Project Discovery Flow Config (/contact & QuickBuildStrip)
 */
export const DISCOVERY_FLOW_CONFIG = {
  buildOptions: [
    {
      id: 'website',
      shortLabel: 'Website',
      title: 'Website / Landing Page',
      tag: 'WEB & UI/UX',
      subtitle: 'High-converting corporate site, storefront, or campaign page.',
    },
    {
      id: 'mobile-app',
      shortLabel: 'Mobile App',
      title: 'Mobile App',
      tag: 'iOS & ANDROID',
      subtitle: 'Customer app, booking flow, or mobile commerce experience.',
    },
    {
      id: 'webapp-erp',
      shortLabel: 'Web App / ERP',
      title: 'Web App / Custom Platform / ERP',
      tag: 'SOFTWARE & OPS',
      subtitle: 'Client portal, SaaS dashboard, billing, or internal ERP.',
    },
    {
      id: 'marketing-growth',
      shortLabel: 'Growth & Ads',
      title: 'Performance Marketing & Growth System',
      tag: 'PAID MEDIA & SEO',
      subtitle: 'Meta/Google ads, SEO/AEO/GEO, and qualified lead generation.',
    },
    {
      id: 'ai-content',
      shortLabel: 'AI & Content',
      title: 'AI Video / Brand Content',
      tag: 'STUDIO & AI',
      subtitle: 'Reels, commercial shoots, brand creatives & AI video assets.',
    },
    {
      id: 'whatsapp-funnel',
      shortLabel: 'WhatsApp Funnel',
      title: 'WhatsApp Automation & Lead Funnel',
      tag: 'API & CONVERSION',
      subtitle: 'Official WhatsApp API workflows, instant replies & CRM routing.',
    },
    {
      id: 'not-sure',
      shortLabel: 'Guide Me',
      title: 'Not Sure Yet — Guide Me',
      tag: 'DISCOVERY',
      subtitle: 'Tell us your goal and we will recommend the leanest starting mix.',
    },
  ],
  serviceToBuildMap: {
    'Performance Marketing & Paid Ads': 'marketing-growth',
    'Social Media Management': 'ai-content',
    'Content Creation & Studio Production': 'ai-content',
    'Graphic Design & Brand Creatives': 'ai-content',
    'Website Design & Development': 'website',
    'Mobile App Development': 'mobile-app',
    'ERP & Business Software': 'webapp-erp',
    'Web Apps & Custom Platforms': 'webapp-erp',
    'SEO / AEO / GEO': 'marketing-growth',
    'Lead Generation & Conversion Systems': 'marketing-growth',
    'WhatsApp Business API & Automation': 'whatsapp-funnel',
    'AI-Powered Creative & Video Solutions': 'ai-content',
    'Digital Strategy & Consulting': 'not-sure',
  },
  goalOptionsByBuild: {
    website: [
      'Generate qualified inbound leads',
      'Sell products online (E-Commerce)',
      'Upgrade an outdated brand presence',
      'Launch a focused ad landing page',
    ],
    'mobile-app': [
      'Launch an MVP for iOS & Android',
      'Streamline customer bookings or orders',
      'Improve retention with push & loyalty',
      'Replace manual field / staff workflows',
    ],
    'webapp-erp': [
      'Replace spreadsheets with an internal ERP',
      'Launch a SaaS product or AI tool',
      'Build a customer or dealer portal',
      'Automate billing, inventory & reporting',
    ],
    'marketing-growth': [
      'Lower cost per qualified lead',
      'Scale e-commerce sales & ROAS',
      'Rank across Google, AEO & AI search',
      'Fix landing page conversion leaks',
    ],
    'ai-content': [
      'Consistent Reels & founder storytelling',
      'High-converting ad video creatives',
      'Complete visual brand identity refresh',
      'AI-powered rapid creative production',
    ],
    'whatsapp-funnel': [
      'Instant automated WhatsApp lead replies',
      'Sync ads directly to WhatsApp & CRM',
      'Send order updates & booking reminders',
      'Share catalogs & qualify buyers 24/7',
    ],
    'not-sure': [
      'Get more qualified leads this quarter',
      'Launch a new brand from scratch',
      'Modernize website + marketing together',
      'Automate repetitive sales & ops tasks',
    ],
  },
  timelineOptions: [
    { id: 'asap', label: 'Fast Sprint (2–4 weeks)', note: 'Priority launch window' },
    { id: '1-2-months', label: 'Planned Rollout (1–2 months)', note: 'Structured build & QA' },
    { id: 'next-quarter', label: 'Exploring for Next Quarter', note: 'Scoping & budget planning' },
    { id: 'retainer', label: 'Ongoing Growth Partner', note: 'Monthly execution sprint' },
  ],
  addonOptions: [
    { label: 'SEO / AEO / GEO', note: 'Google + AI answer visibility' },
    { label: 'WhatsApp Business API', note: 'Automated lead replies & alerts' },
    { label: 'Paid Ads & Funnel Setup', note: 'Meta & Google acquisition' },
    { label: 'AI Video & Brand Creatives', note: 'Reels & high-converting hooks' },
    { label: 'Full Growth Stack', note: 'Bundle creative + ads + automation' },
    { label: 'Core Build Only', note: 'Keep scope tightly focused' },
  ],
};

/**
 * Technical Stack / Tools Showcase (Tabs + Dark Glass Cards)
 */
export const TECH_STACK_TABS = [
  { id: 'mobile', label: 'Mobile Dev' },
  { id: 'web', label: 'Web Dev' },
  { id: 'programming', label: 'Programming' },
  { id: 'backend', label: 'Backend Dev' },
];

export const TECH_STACK_ITEMS = {
  mobile: [
    { name: 'Flutter', code: 'FL', dots: 5 },
    { name: 'Android', code: 'AD', dots: 5 },
    { name: 'iOS', code: 'iO', dots: 5 },
    { name: 'Playstore', code: 'PS', dots: 4 },
  ],
  web: [
    { name: 'HTML5 / CSS3', code: 'H5', dots: 5 },
    { name: 'JavaScript', code: 'JS', dots: 5 },
    { name: 'WordPress', code: 'WP', dots: 5 },
    { name: 'Wix / Custom UI', code: 'WX', dots: 4 },
  ],
  programming: [
    { name: 'Python', code: 'PY', dots: 5 },
    { name: 'C / C++', code: 'C+', dots: 4 },
    { name: 'Java', code: 'JV', dots: 4 },
  ],
  backend: [
    { name: 'MySQL', code: 'SQL', dots: 5 },
    { name: 'FastAPI', code: 'FA', dots: 5 },
    { name: 'Firebase', code: 'FB', dots: 5 },
  ],
};

export const FEATURED_HOME_PROJECT_SLUGS = [
  'interior-solutions',
  'flippy',
  'nexus-document-parser',
  'ameerah',
  'propcity',
  'pharmasave',
];

/**
 * Realistic placeholder client testimonials.
 * Marked `isPlaceholder: true` for straightforward replacement with verified quotes.
 */
export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote:
      'Working directly with The Buzz Media gave us both a sharper digital storefront and a steady stream of qualified inquiries. They think like business owners, not just designers.',
    author: 'Founder, Interior & Construction Partner',
    company: 'Hyderabad · Web & Lead Systems',
    projectRef: 'Interior Solutions',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-2',
    quote:
      'Instead of juggling three separate freelancers for creatives, web dev, and ads, one founder-led team owned the entire launch and kept every sprint transparent.',
    author: 'Co-Founder, D2C Fragrance & Retail Brand',
    company: 'E-Commerce · Creative & Performance',
    projectRef: 'Ameerah',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-3',
    quote:
      'From positioning complex product capabilities clearly on our web platform to tightening our conversion flow, their technical and creative instincts aligned from day one.',
    author: 'Product Lead, SaaS & Document Tech',
    company: 'Technology · Platform & UI/UX',
    projectRef: 'Nexus Document Parser',
    isPlaceholder: true,
  },
];

/**
 * 4-Step Delivery Process Grid
 */
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Audit your offer, audience psychology, funnel leaks, and technical stack through direct founder discovery.',
    highlight: false,
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Architect clear brand messaging, editorial UI/UX wireframes, creative concepts, and conversion pathways.',
    highlight: false,
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Engineer fast websites, custom software or ERP workflows, ad systems, and WhatsApp automation built to perform.',
    highlight: true,
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'Ship cleanly with analytics instrumentation, campaign activation, and ongoing iteration for compounding attention.',
    highlight: false,
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Work (18)' },
  { id: 'ecommerce', label: 'E-Commerce & Retail (8)' },
  { id: 'health-edu', label: 'Health, Edu & Impact (5)' },
  { id: 'realestate', label: 'Real Estate & Interiors (3)' },
  { id: 'tech', label: 'Tech & Platforms (2)' },
];

/**
 * Complete 18 Client Portfolio Projects
 */
export const CLIENT_PROJECTS = [
  {
    id: 0,
    slug: 'sorta',
    name: 'Sorta',
    category: 'saas',
    categoryLabel: 'Platform & Community',
    domain: 'sorta.club',
    url: 'https://sorta.club/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/WhatsApp%20Image%202026-12-14%20at%2010.39.41%20PM%20(1).jpeg',
  },
  {
    id: 2,
    slug: 'flippy',
    name: 'Flippy',
    category: 'ecommerce',
    categoryLabel: 'Consumer Brand',
    domain: 'flippyworld.com',
    url: 'https://flippyworld.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/flippy.webp',
  },
  {
    id: 1,
    slug: 'interior-solutions',
    name: 'Interior Solutions',
    category: 'realestate',
    categoryLabel: 'Interiors & Construction',
    domain: 'interiorsolutionsho.com',
    url: 'https://www.interiorsolutionsho.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/Int-Sol-and-Const/refs/heads/main/WhatsApp%20Image%202026-12-10%20at%205.32.50%20PM.jpeg',
  },
  {
    id: 3,
    slug: 'z-line-fitness-rehab',
    name: 'Z-Line Fitness & Rehab',
    category: 'health-edu',
    categoryLabel: 'Fitness & Rehab',
    domain: 'zlinefitnessrehab.com',
    url: 'https://zlinefitnessrehab.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/zline-fitness.webp',
  },
  {
    id: 4,
    slug: 'hyderabad-lucky-pellipoola-jada',
    name: 'Hyderabad Lucky Pellipoola Jada',
    category: 'ecommerce',
    categoryLabel: 'Bridal & Cultural D2C',
    domain: 'pellipoolajadahyd.com',
    url: 'https://pellipoolajadahyd.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/lucky-pellipoola-jada.webp',
  },
  {
    id: 5,
    slug: 'chandana-kollections',
    name: 'Chandana Kollections',
    category: 'ecommerce',
    categoryLabel: 'Apparel & Ethnic Store',
    domain: 'chandanakollections.com',
    url: 'https://chandanakollections.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/chandana-kollections.webp',
  },
  {
    id: 6,
    slug: 'property-mates-pvt-ltd',
    name: 'Property Mates Pvt Ltd',
    category: 'realestate',
    categoryLabel: 'Real Estate Advisory',
    domain: 'propertymatespvtltd.com',
    url: 'https://propertymatespvtltd.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/property-mates.webp',
  },
  {
    id: 7,
    slug: 'machardan-factory',
    name: 'Machardan Factory',
    category: 'ecommerce',
    categoryLabel: 'Manufacturing & D2C',
    domain: 'machardanfactory.com',
    url: 'https://machardanfactory.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/machardan%20factory.jpeg',
  },
  {
    id: 8,
    slug: 'vfix-tech',
    name: 'vFix Tech',
    category: 'tech',
    categoryLabel: 'IT & Device Tech (AU)',
    domain: 'vfixtechs.com.au',
    url: 'https://vfixtechs.com.au/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/vfixtech.webp',
  },
  {
    id: 9,
    slug: 'nexus-document-parser',
    name: 'Nexus Document Parser',
    category: 'tech',
    categoryLabel: 'SaaS & AI Parsing',
    domain: 'nexusdoc.io',
    url: 'https://nexusdoc.io/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/nexus-document-parser.webp',
  },
  {
    id: 10,
    slug: 'advanced-tailoring',
    name: 'Advanced Tailoring',
    category: 'ecommerce',
    categoryLabel: 'Bespoke Fashion',
    domain: 'advancedtailoring.com',
    url: 'https://www.advancedtailoring.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/advanced-tailoring.webp',
  },
  {
    id: 11,
    slug: 'ameerah',
    name: 'Ameerah',
    category: 'ecommerce',
    categoryLabel: 'Luxury Fragrances',
    domain: 'ameerahperfume.com',
    url: 'https://www.ameerahperfume.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/Ameerah_Perfume_1600x800.webp',
  },
  {
    id: 12,
    slug: 'al-salam-fish-land',
    name: 'Al Salam Fish Land',
    category: 'ecommerce',
    categoryLabel: 'Fresh Food & Commerce',
    domain: 'alsalamfishland.com',
    url: 'https://www.alsalamfishland.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/al-salam-fish-land.webp',
  },
  {
    id: 13,
    slug: 'propcity',
    name: 'PropCity',
    category: 'realestate',
    categoryLabel: 'PropTech Platform',
    domain: 'propthings.in',
    url: 'https://www.propthings.in/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/propcity.webp',
  },
  {
    id: 14,
    slug: 'sir-foundation',
    name: 'SIR Foundation',
    category: 'health-edu',
    categoryLabel: 'Non-Profit & Impact',
    domain: 'sirfoundationofficial.com',
    url: 'https://www.sirfoundationofficial.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/sir-foundation.webp',
  },
  {
    id: 15,
    slug: 'omatic-educational-overseas',
    name: 'Omatic Educational Overseas',
    category: 'health-edu',
    categoryLabel: 'Overseas Education',
    domain: 'omaticoverseas.com',
    url: 'https://omaticoverseas.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/omatic.webp',
  },
  {
    id: 16,
    slug: 'momin-mart',
    name: 'Momin Mart',
    category: 'ecommerce',
    categoryLabel: 'Online Marketplace',
    domain: 'mominmart.com',
    url: 'https://www.mominmart.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/mominmart.webp',
  },
  {
    id: 17,
    slug: 'madrasa-ibadur-rahman',
    name: 'Madrasa Ibadur Rahman',
    category: 'health-edu',
    categoryLabel: 'Educational Institution',
    domain: 'madrasaibadurrahman.com',
    url: 'https://madrasaibadurrahman.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/madrasa-ibadur-rahman.webp',
  },
  {
    id: 18,
    slug: 'pharmasave',
    name: 'Pharmasave',
    category: 'health-edu',
    categoryLabel: 'Pharmacy & Healthcare',
    domain: 'pharmasave.co.in',
    url: 'https://pharmasave.co.in/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/WhatsApp%20Image%202026-09-13%20at%2012.56.09%20PM.jpeg',
  },
];


/**
 * Case Studies Data (/case-studies)
 * Grounded strictly in real client builds from CLIENT_PROJECTS — zero fabricated stats.
 */
export const CASE_STUDY_CATEGORIES = [
  { id: 'all', label: 'All Case Studies' },
  { id: 'realestate', label: 'Interiors & PropTech' },
  { id: 'ecommerce', label: 'E-Commerce & D2C' },
  { id: 'tech', label: 'SaaS & Tech' },
  { id: 'health-edu', label: 'Health & Rehab' },
];

export const CASE_STUDIES_DATA = [
  {
    id: 'cs-interior-solutions',
    slug: 'interior-solutions',
    category: 'realestate',
    categoryLabel: 'Interiors & Construction',
    title: 'Interior Solutions',
    url: 'https://www.interiorsolutionsho.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/Int-Sol-and-Const/refs/heads/main/WhatsApp%20Image%202026-12-10%20at%205.32.50%20PM.jpeg',
    challenge:
      'Present turnkey interior and construction capabilities with high visual trust so residential and commercial prospects can evaluate craftsmanship before booking a site visit.',
    buildScope: [
      'Responsive corporate & portfolio web architecture',
      'Project showcase layout with mobile-first inquiry routing',
      'Local Hyderabad search structure & fast asset delivery',
    ],
    outcome:
      'Live digital storefront positioning Interior Solutions clearly for inbound consultation requests.',
  },
  {
    id: 'cs-nexus-doc',
    slug: 'nexus-document-parser',
    category: 'tech',
    categoryLabel: 'SaaS & AI Parsing',
    title: 'Nexus Document Parser',
    url: 'https://nexusdoc.io/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/nexus-document-parser.webp',
    challenge:
      'Translate technical document-parsing capabilities into a clean, scannable SaaS product experience for operators and engineering teams.',
    buildScope: [
      'Product-led SaaS UI/UX & workflow storytelling',
      'Clean feature hierarchy & conversion-focused CTAs',
      'Technical SEO & structured metadata setup',
    ],
    outcome:
      'Production SaaS web platform clearly communicating parsing workflows and onboarding paths.',
  },
  {
    id: 'cs-ameerah',
    slug: 'ameerah',
    category: 'ecommerce',
    categoryLabel: 'Luxury Fragrances · D2C',
    title: 'Ameerah',
    url: 'https://www.ameerahperfume.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/Ameerah_Perfume_1600x800.webp',
    challenge:
      'Capture luxury fragrance positioning online with tactile visual storytelling and friction-free mobile shopping.',
    buildScope: [
      'Editorial D2C e-commerce storefront design',
      'High-impact product visual framing & mobile checkout flow',
      'Brand creative direction & ad-ready landing structure',
    ],
    outcome:
      'Cohesive luxury D2C storefront ready for paid social acquisition and direct online orders.',
  },
  {
    id: 'cs-flippy',
    slug: 'flippy',
    category: 'ecommerce',
    categoryLabel: 'Consumer Brand',
    title: 'Flippy',
    url: 'https://flippyworld.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/flippy.webp',
    challenge:
      'Build an energetic, fast-loading consumer brand presence that communicates product value within seconds on mobile.',
    buildScope: [
      'Custom responsive web design & interactive product sections',
      'Performance-optimized image delivery & clean UI',
      'Direct inquiry & conversion pathway setup',
    ],
    outcome:
      'Live consumer brand platform built for speed, clarity, and campaign traffic.',
  },
  {
    id: 'cs-zline',
    slug: 'z-line-fitness-rehab',
    category: 'health-edu',
    categoryLabel: 'Fitness & Rehab',
    title: 'Z-Line Fitness & Rehab',
    url: 'https://zlinefitnessrehab.com/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/zline-fitness.webp',
    challenge:
      'Combine clinical physiotherapy credibility with modern fitness coaching in a clear, approachable digital experience.',
    buildScope: [
      'Service-focused healthcare & rehab web architecture',
      'Clear program breakdown & appointment inquiry flow',
      'Local search & mobile-friendly navigation',
    ],
    outcome:
      'Trust-first web presence helping clients explore rehab programs and book consultations.',
  },
  {
    id: 'cs-propcity',
    slug: 'propcity',
    category: 'realestate',
    categoryLabel: 'PropTech Platform',
    title: 'PropCity',
    url: 'https://www.propthings.in/',
    imageUrl:
      'https://raw.githubusercontent.com/Ateeqqqq/thebuzzmedia-assets/refs/heads/main/propcity.webp',
    challenge:
      'Organize real estate listings and advisory services into an intuitive, fast-browsing PropTech platform.',
    buildScope: [
      'Structured property discovery UI & responsive grid',
      'Lead capture & WhatsApp-ready buyer routing',
      'SEO-friendly page hierarchy for regional search',
    ],
    outcome:
      'Live PropTech platform streamlining property exploration and buyer inquiries.',
  },
];

/**
 * Founder-Led Blog & Guides (/blog)
 */
export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'web-engineering', label: 'Web Engineering' },
  { id: 'mobile-apps', label: 'Mobile Apps' },
  { id: 'seo-aeo-geo', label: 'SEO / AEO / GEO' },
  { id: 'digital-growth', label: 'Digital Growth' },
];

export const BLOG_POSTS = [
  {
    id: 'blog-seo-aeo-geo',
    category: 'seo-aeo-geo',
    categoryLabel: 'SEO / AEO / GEO',
    readTime: '5 min read',
    title: 'SEO, AEO & GEO: How Hyderabad Brands Win Search Beyond Ten Blue Links',
    excerpt:
      'Why modern discoverability requires clean technical SEO, direct-answer AEO blocks, and entity-clear GEO structure for AI assistants.',
    sections: [
      'Search behavior has shifted from keyword-stuffed pages to direct answers. Buyers now ask Google, Maps, ChatGPT, and Gemini specific commercial questions before they ever click a website.',
      'Technical SEO remains the foundation: fast Core Web Vitals, clean canonicals, semantic headings, and JSON-LD schema ensure crawlers can parse every service and location page.',
      'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) build on top of that foundation by structuring clear, factual service definitions, FAQs, and entity relationships so AI engines cite your brand accurately.',
    ],
  },
  {
    id: 'blog-web-speed-trust',
    category: 'web-engineering',
    categoryLabel: 'Web Engineering',
    readTime: '4 min read',
    title: 'Why Most Agency Websites Fail Conversion Before the First Scroll',
    excerpt:
      'Practical engineering principles we use at The Buzz Media to turn slow brochure sites into fast, high-trust conversion systems.',
    sections: [
      'A slow or cluttered hero costs attention in the first three seconds. Visitors need to immediately see who you are, what problem you solve, and the clearest next step.',
      'Instead of heavy unoptimized sliders or generic templates, we pair crisp typography, lightweight CSS/React architecture, and direct WhatsApp or consultation routing.',
      'When design, copy, and engineering are built by one cohesive team, every landing page supports paid ads, organic search, and founder credibility simultaneously.',
    ],
  },
  {
    id: 'blog-flutter-app-launch',
    category: 'mobile-apps',
    categoryLabel: 'Mobile Apps',
    readTime: '5 min read',
    title: 'Shipping Flutter Apps Through Play Store & App Store Without Surprises',
    excerpt:
      'A practical checklist covering UI/UX flows, API integration, store compliance, push notifications, and post-launch support.',
    sections: [
      'Building a mobile app is only half the journey—getting through Google Play Store and Apple App Store review cleanly requires planning privacy disclosures, permissions, and account flows early.',
      'With Flutter, we ship a single high-performance codebase across Android and iOS while keeping native 60fps gestures and clean REST or FastAPI/Firebase backend sync.',
      'Before launch, we instrument event analytics and push notification pipelines so founders can measure retention and iterate immediately after release.',
    ],
  },
  {
    id: 'blog-whatsapp-growth-systems',
    category: 'digital-growth',
    categoryLabel: 'Digital Growth',
    readTime: '4 min read',
    title: 'Connecting Paid Ads Directly to WhatsApp Automation & CRM Pipelines',
    excerpt:
      'How Indian SMEs and D2C brands reduce lead drop-off by pairing Meta/Google campaigns with instant WhatsApp Business API workflows.',
    sections: [
      'Running ads to a slow contact form creates unnecessary friction—especially on mobile where most buyers prefer messaging directly on WhatsApp.',
      'By connecting ad clicks and landing pages to official WhatsApp Business API flows, brands can qualify inquiries, share catalogs, and route hot leads to sales teams in seconds.',
      'Combined with disciplined creative testing and clear offer positioning, automated follow-ups turn existing ad spend into a more predictable pipeline.',
    ],
  },
];
