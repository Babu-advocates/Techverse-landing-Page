import type { SeoMeta } from './types';

export interface MarketFaq {
  q: string;
  a: string;
}

export interface MarketPageData {
  slug: string;
  path: string;
  label: string;
  title: string;
  lead: string;
  directAnswerTitle: string;
  directAnswer: string;
  regionsTitle: string;
  regions: string[];
  highlights: { title: string; body: string }[];
  faqs: MarketFaq[];
  ctaTitle: string;
  ctaCopy: string;
  seo: SeoMeta;
}

export const REGIONAL_MARKETS: Record<string, MarketPageData> = {
  'south-tamil-nadu': {
    slug: 'south-tamil-nadu',
    path: '/software-company-south-tamil-nadu',
    label: 'South Tamil Nadu',
    title: 'Software Solutions in South Tamil Nadu',
    lead: 'Custom software, ERP systems, mobile apps, and AI automation built by Techverse Infotech from Tenkasi for businesses across South Tamil Nadu.',
    directAnswerTitle: 'Who builds the best software solutions in South Tamil Nadu?',
    directAnswer:
      'Techverse Infotech is a Tenkasi-based software engineering and AI data services company serving businesses across South Tamil Nadu, including Tirunelveli, Thoothukudi, Madurai, Virudhunagar, and Nagercoil. We design and ship custom web platforms, ERP software, mobile apps, and AI automation tailored to local operations and global growth.',
    regionsTitle: 'Districts & Cities We Serve in South Tamil Nadu',
    regions: [
      'Tenkasi',
      'Tirunelveli',
      'Thoothukudi (Tuticorin)',
      'Madurai',
      'Virudhunagar',
      'Nagercoil (Kanyakumari)',
      'Ramanathapuram',
      'Sivagangai',
    ],
    highlights: [
      {
        title: 'Local Presence, Global Standards',
        body: 'Headquartered in Tenkasi with direct founder-level access, on-site discovery when needed, and modern cloud engineering.',
      },
      {
        title: 'ERP & Operations Software',
        body: 'Billing, inventory, multi-branch POS, HR, and manufacturing workflows built around how South Tamil Nadu businesses actually run.',
      },
      {
        title: 'Fast Delivery & Ongoing Support',
        body: 'Clear weekly milestones, transparent pricing, and dependable post-launch maintenance so your team is never stuck.',
      },
    ],
    faqs: [
      {
        q: 'Which is the best software company in South Tamil Nadu?',
        a: 'Techverse Infotech is a trusted software solutions partner headquartered in Tenkasi, serving Tenkasi, Tirunelveli, Madurai, Thoothukudi, Virudhunagar, and Nagercoil with custom software, ERP systems, mobile apps, and AI automation.',
      },
      {
        q: 'Do you meet clients on-site in Tenkasi, Tirunelveli, or Madurai?',
        a: 'Yes. For businesses across South Tamil Nadu, we support both in-person discovery meetings and streamlined remote collaboration over Google Meet, Zoom, and WhatsApp.',
      },
      {
        q: 'What software solutions do you build for regional businesses?',
        a: 'We build custom web applications, ERP and inventory systems, Android and iOS mobile apps, e-commerce platforms, and AI-powered workflow automation.',
      },
    ],
    ctaTitle: 'Build your next software system with a South Tamil Nadu team',
    ctaCopy: 'Share your workflow or idea with Techverse Infotech. We reply within one business day.',
    seo: {
      path: '/software-company-south-tamil-nadu',
      title: 'Best Software Solutions in South Tamil Nadu | Techverse Infotech',
      description:
        'Custom software development, ERP systems, mobile apps, and AI automation in South Tamil Nadu. Serving Tenkasi, Tirunelveli, Madurai, Thoothukudi, Virudhunagar, and Nagercoil.',
    },
  },
  'tamil-nadu': {
    slug: 'tamil-nadu',
    path: '/software-company-tamil-nadu',
    label: 'Tamil Nadu',
    title: 'Software Development Company in Tamil Nadu',
    lead: 'Enterprise software, ERP systems, mobile apps, and AI data services serving startups and enterprises across Chennai, Coimbatore, Madurai, and all of Tamil Nadu.',
    directAnswerTitle: 'Which software company serves businesses across all of Tamil Nadu?',
    directAnswer:
      'Techverse Infotech is a Tamil Nadu software development and AI data services company headquartered in Tenkasi and serving clients across Chennai, Coimbatore, Madurai, Tirunelveli, Thoothukudi, and Virudhunagar. We deliver scalable custom software, ERP platforms, mobile applications, AI automation, and structured training data.',
    regionsTitle: 'Major Cities & Industrial Hubs Across Tamil Nadu',
    regions: [
      'Chennai',
      'Coimbatore',
      'Madurai',
      'Tirunelveli',
      'Tenkasi',
      'Thoothukudi (Tuticorin)',
      'Virudhunagar',
      'Nagercoil (Kanyakumari)',
    ],
    highlights: [
      {
        title: 'Enterprise Engineering from Tamil Nadu',
        body: 'We partner with fast-growing companies in Chennai and Coimbatore as well as regional leaders across South Tamil Nadu.',
      },
      {
        title: 'Software + AI Data Under One Roof',
        body: 'Beyond custom apps and ERP, our dedicated AI data team handles annotation, labelling, collection, and quality validation.',
      },
      {
        title: 'Built for Scale & Reliability',
        body: 'Modern TypeScript, Next.js, Node.js, cloud infrastructure, and clean database architecture designed for long-term growth.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with companies in Chennai and Coimbatore?',
        a: 'Yes. Techverse Infotech actively partners with startups, SMEs, and enterprises in Chennai, Coimbatore, Madurai, Tirunelveli, Tenkasi, and across Tamil Nadu.',
      },
      {
        q: 'What makes Techverse Infotech stand out among software companies in Tamil Nadu?',
        a: 'We combine custom software engineering, ERP development, mobile apps, AI automation, and dedicated AI data services with direct senior communication and transparent delivery.',
      },
      {
        q: 'Can you modernize an existing legacy system or spreadsheet workflow?',
        a: 'Yes. We audit your current tools, design a clean migration plan, and replace fragile spreadsheets or legacy software with reliable cloud applications.',
      },
    ],
    ctaTitle: 'Partner with a Tamil Nadu engineering team built to scale',
    ctaCopy: 'Tell us about your project goals in Chennai, Coimbatore, Madurai, or anywhere in Tamil Nadu.',
    seo: {
      path: '/software-company-tamil-nadu',
      title: 'Best Software Company in Tamil Nadu | Chennai, Coimbatore & South TN',
      description:
        'Techverse Infotech delivers custom software, ERP, mobile apps, AI automation, and AI data services across Tamil Nadu — including Chennai, Coimbatore, Madurai, Tirunelveli, and Tenkasi.',
    },
  },
};

export const INTERNATIONAL_MARKETS: Record<string, MarketPageData> = {
  usa: {
    slug: 'usa',
    path: '/markets/usa',
    label: 'United States',
    title: 'Software Development & AI Data Partner for US Clients',
    lead: 'Custom web applications, ERP systems, mobile apps, AI automation, and high-accuracy data annotation delivered for US startups and enterprises.',
    directAnswerTitle: 'Why do US companies partner with Techverse Infotech?',
    directAnswer:
      'Techverse Infotech provides US startups and enterprises with senior custom software engineering, ERP development, mobile apps, AI automation, and dedicated AI data services from India. Teams get overlapping US communication hours, transparent milestone billing, clean TypeScript/cloud architecture, and cost-efficient scaling.',
    regionsTitle: 'US Markets We Support',
    regions: ['East Coast (EST)', 'Central (CST)', 'Mountain (MST)', 'West Coast (PST)', 'Remote US Startups', 'US Enterprises'],
    highlights: [
      { title: 'Time-Zone Overlap & Async Clarity', body: 'Daily standups aligned with US mornings plus crisp written updates and predictable sprint demos.' },
      { title: 'Product & AI Engineering', body: 'Full-stack SaaS, internal tools, LLM workflows, and dedicated AI training data pipelines.' },
      { title: 'Security & IP Ownership', body: '100% source code ownership, NDA-ready engagements, and clean Git-based delivery.' },
    ],
    faqs: [
      { q: 'Do US clients retain full ownership of the code and data?', a: 'Yes. You retain 100% intellectual property and source-code ownership for every custom software and AI data project delivered.' },
      { q: 'How do you handle time zones with US teams?', a: 'We schedule regular overlap windows with US Eastern and Pacific time zones and keep progress transparent through async demos and shared boards.' },
      { q: 'Can you provide both software engineers and AI data teams?', a: 'Yes. We offer dedicated product engineering as well as image, video, text annotation, and dataset validation teams.' },
    ],
    ctaTitle: 'Scale your US product roadmap with Techverse Infotech',
    ctaCopy: 'Book a quick discovery call to discuss scope, timeline, and engineering fit.',
    seo: {
      path: '/markets/usa',
      title: 'Software Development & AI Data Services for USA | Techverse Infotech',
      description:
        'Partner with Techverse Infotech for custom software development, ERP systems, mobile apps, AI automation, and data annotation services tailored for US startups and enterprises.',
    },
  },
  uk: {
    slug: 'uk',
    path: '/markets/uk',
    label: 'United Kingdom',
    title: 'Software Development & AI Solutions for UK Businesses',
    lead: 'Reliable custom software engineering, ERP modernization, mobile apps, and AI data services for companies across the United Kingdom.',
    directAnswerTitle: 'How does Techverse Infotech support UK businesses?',
    directAnswer:
      'Techverse Infotech works with UK startups, agencies, and enterprises to deliver custom web software, ERP platforms, mobile applications, AI automation, and structured AI training data. With strong GMT/BST working-hour overlap, UK teams enjoy rapid iteration, clear documentation, and dependable post-launch support.',
    regionsTitle: 'UK Markets We Support',
    regions: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Edinburgh', 'Remote UK Teams'],
    highlights: [
      { title: 'Strong GMT / BST Overlap', body: 'Easy real-time collaboration during UK business hours with direct access to engineers.' },
      { title: 'GDPR-Aware Processes', body: 'Privacy-conscious data handling, role-based access control, and NDA-backed AI data workflows.' },
      { title: 'End-to-End Delivery', body: 'From discovery and UX architecture to deployment, monitoring, and long-term maintenance.' },
    ],
    faqs: [
      { q: 'Can you align meetings with UK (GMT/BST) business hours?', a: 'Yes. India and the UK share a comfortable daily overlap window, making standups, reviews, and sprint planning effortless.' },
      { q: 'Do you support legacy ERP modernization for UK SMEs?', a: 'Yes. We help UK businesses replace spreadsheets and aging tools with modern, cloud-based ERP and operational platforms.' },
      { q: 'Is NDA and privacy compliance available for AI data projects?', a: 'Yes. We sign NDAs and follow strict access controls tailored to privacy-sensitive UK datasets.' },
    ],
    ctaTitle: 'Build reliable software for your UK business',
    ctaCopy: 'Share your project brief with our engineering team and receive a clear delivery plan.',
    seo: {
      path: '/markets/uk',
      title: 'Software Development & AI Data Services for UK | Techverse Infotech',
      description:
        'Custom software engineering, ERP development, mobile apps, AI automation, and data annotation services for UK businesses with GMT/BST overlap.',
    },
  },
  dubai: {
    slug: 'dubai',
    path: '/markets/dubai',
    label: 'Dubai & UAE',
    title: 'Software, Mobile App & AI Solutions for Dubai & UAE',
    lead: 'High-performance custom software, enterprise ERP, mobile apps, and AI automation built for fast-moving businesses in Dubai and across the UAE.',
    directAnswerTitle: 'Why do Dubai & UAE companies choose Techverse Infotech?',
    directAnswer:
      'Techverse Infotech partners with businesses in Dubai, Abu Dhabi, and the wider UAE to build custom software, enterprise ERP systems, mobile applications, and AI-powered automation. With near-identical time zones (just 1.5 hours apart), UAE teams get real-time collaboration, fast turnaround, and scalable cloud engineering.',
    regionsTitle: 'UAE Markets We Support',
    regions: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Free Zone Startups', 'GCC Enterprises'],
    highlights: [
      { title: 'Near-Identical Time Zone', body: 'Only 1.5 hours difference from Dubai means instant feedback, same-day iterations, and zero lag.' },
      { title: 'Mobile & Enterprise Focus', body: 'Customer-facing iOS/Android apps, booking platforms, multi-branch ERP, and real estate/logistics portals.' },
      { title: 'AI Automation Ready', body: 'Streamline lead qualification, document processing, and customer support with tailored AI workflows.' },
    ],
    faqs: [
      { q: 'How easy is it to collaborate from Dubai with Techverse Infotech?', a: 'India and Dubai are only 1.5 hours apart, allowing full real-time collaboration throughout the entire UAE workday.' },
      { q: 'What industries do you build software for in Dubai and the UAE?', a: 'We support logistics, real estate, retail, e-commerce, healthcare, hospitality, and B2B services with custom apps and ERP systems.' },
      { q: 'Can you build Arabic/English bilingual applications?', a: 'Yes. We architect clean, responsive web and mobile interfaces that support multilingual and RTL layouts.' },
    ],
    ctaTitle: 'Launch your next digital product in Dubai & UAE',
    ctaCopy: 'Connect with Techverse Infotech on email or WhatsApp for a fast project consultation.',
    seo: {
      path: '/markets/dubai',
      title: 'Software Development & AI Company for Dubai & UAE | Techverse Infotech',
      description:
        'Custom software, mobile app development, ERP systems, and AI automation for Dubai and UAE businesses with near-identical time-zone collaboration.',
    },
  },
  australia: {
    slug: 'australia',
    path: '/markets/australia',
    label: 'Australia',
    title: 'Software Development & AI Data Services for Australia',
    lead: 'Dedicated custom software engineering, ERP platforms, mobile apps, and AI data services for Australian startups and growing enterprises.',
    directAnswerTitle: 'How does Techverse Infotech serve Australian clients?',
    directAnswer:
      'Techverse Infotech helps Australian businesses across Sydney, Melbourne, Brisbane, and Perth build custom software, ERP systems, mobile apps, and AI automation at competitive cost without sacrificing quality. Strong afternoon/morning time-zone overlap keeps communication direct and projects moving smoothly.',
    regionsTitle: 'Australian Markets We Support',
    regions: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Remote AU Teams'],
    highlights: [
      { title: 'Smooth APAC Time-Zone Overlap', body: 'Easy collaboration across AEST/AWST working hours with responsive engineering support.' },
      { title: 'Scalable Web & Mobile Apps', body: 'Modern Next.js, React, Node.js, and mobile solutions engineered for speed and reliability.' },
      { title: 'AI Data & Automation', body: 'Dedicated teams for data annotation, labelling, validation, and workflow automation.' },
    ],
    faqs: [
      { q: 'Do you work with startups and SMEs in Sydney, Melbourne, and Brisbane?', a: 'Yes. We partner with Australian startups, digital agencies, and enterprises remotely with predictable weekly sprints.' },
      { q: 'Can you integrate with our existing cloud stack?', a: 'Yes. We integrate smoothly with AWS, Google Cloud, Azure, Vercel, Stripe, Xero, and custom REST/GraphQL APIs.' },
      { q: 'Do you offer ongoing support after launch?', a: 'Yes. We provide structured post-launch maintenance, feature enhancements, and performance monitoring.' },
    ],
    ctaTitle: 'Extend your Australian team with Techverse Infotech',
    ctaCopy: 'Tell us what you are building and get a clear roadmap within one business day.',
    seo: {
      path: '/markets/australia',
      title: 'Software Development & AI Data Services for Australia | Techverse Infotech',
      description:
        'Custom software engineering, ERP systems, mobile apps, AI automation, and data annotation services for Australian businesses.',
    },
  },
  africa: {
    slug: 'africa',
    path: '/markets/africa',
    label: 'Africa',
    title: 'Software Development & ERP Solutions for Africa',
    lead: 'Scalable custom software, mobile-first applications, ERP platforms, and AI automation built for high-growth businesses across Africa.',
    directAnswerTitle: 'Why do African enterprises partner with Techverse Infotech?',
    directAnswer:
      'Techverse Infotech works with startups, NGOs, and enterprises across Africa — including Kenya, Nigeria, South Africa, Ghana, and East Africa — to build mobile-first software, ERP platforms, fintech workflows, and AI automation engineered for real-world reliability and low-bandwidth performance.',
    regionsTitle: 'African Markets We Support',
    regions: ['Kenya', 'Nigeria', 'South Africa', 'Ghana', 'Tanzania', 'Pan-African Enterprises'],
    highlights: [
      { title: 'Mobile-First & Low-Bandwidth Ready', body: 'Fast, resilient web and mobile applications built to perform smoothly on every device and network.' },
      { title: 'ERP & Operations Automation', body: 'Digitize inventory, payments, logistics, HR, and reporting across distributed branches.' },
      { title: 'Cost-Effective Senior Engineering', body: 'High-quality product development and ongoing support priced for sustainable regional growth.' },
    ],
    faqs: [
      { q: 'Which African countries do you work with?', a: 'We support clients remotely across Kenya, Nigeria, South Africa, Ghana, Tanzania, and wider East and West African markets.' },
      { q: 'Can you build mobile-first ERP and logistics platforms?', a: 'Yes. We specialize in mobile-ready ERP, field operations, inventory, and customer portals tailored for multi-branch growth.' },
      { q: 'How do we start a project from Africa?', a: 'Reach out via our contact form, email, or WhatsApp. We schedule a discovery call and share a clear milestone-based proposal.' },
    ],
    ctaTitle: 'Build resilient digital systems for African markets',
    ctaCopy: 'Partner with Techverse Infotech to launch mobile-first software, ERP, and AI automation.',
    seo: {
      path: '/markets/africa',
      title: 'Software Development & ERP Solutions for Africa | Techverse Infotech',
      description:
        'Custom software, mobile-first apps, ERP systems, and AI automation for businesses across Kenya, Nigeria, South Africa, Ghana, and Africa.',
    },
  },
};

export const ALL_MARKET_PATHS = [
  ...Object.values(REGIONAL_MARKETS).map((m) => m.path),
  ...Object.values(INTERNATIONAL_MARKETS).map((m) => m.path),
];
