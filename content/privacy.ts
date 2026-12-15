import { SITE } from './site';

export const privacyMeta = {
  title: 'Privacy Policy | Techverse Infotech',
  description:
    'Learn how Techverse Infotech collects, uses, stores, and protects personal information across our website, project inquiries, AI data services, and careers portal.',
  path: '/privacy-policy',
  effectiveDate: 'December 15, 2026',
  lastUpdated: 'December 15, 2026',
} as const;

export const privacyHighlights = [
  {
    label: '01 / Collection',
    title: 'Minimal, Purpose-Built Data',
    detail:
      'We only collect information you actively submit through project inquiries or career applications, plus standard technical and campaign measurement signals.',
  },
  {
    label: '02 / Confidentiality',
    title: 'Client Data & AI Isolation',
    detail:
      'Project specs, codebases, and AI annotation datasets are governed by strict confidentiality agreements and are never used to train unrelated public models.',
  },
  {
    label: '03 / Sharing',
    title: 'Zero Data Broker Sales',
    detail:
      'We never sell, rent, or trade your personal information. Data is shared only with vetted infrastructure and email sub-processors required to operate our services.',
  },
  {
    label: '04 / Control',
    title: 'Full Access & Deletion Rights',
    detail: `You can request access, correction, or deletion of your inquiry or application records at any time by emailing ${SITE.email}.`,
  },
] as const;

export type PrivacySection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
  table?: {
    caption: string;
    headers: [string, string, string];
    rows: [string, string, string][];
  };
};

export const privacySections: PrivacySection[] = [
  {
    id: 'overview-scope',
    number: '01',
    title: 'Overview & Scope',
    paragraphs: [
      `${SITE.name} ("Techverse", "we", "our", or "us"), headquartered in ${SITE.address}, respects your privacy and is committed to protecting the personal information you share with us.`,
      `This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit ${SITE.url}, submit a project inquiry, apply for a role through our careers portal, or communicate with our team via email, phone, or WhatsApp.`,
      'By accessing or using our website, you acknowledge the practices described in this policy. Commercial software engineering and AI data service engagements are additionally governed by mutual Non-Disclosure Agreements (NDAs) and Master Service Agreements (MSAs).',
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We collect personal information directly from you when you interact with our forms or team, as well as limited technical metadata generated automatically by your browser.',
    ],
    table: {
      caption: 'Categories of personal information collected across Techverse Infotech touchpoints',
      headers: ['Touchpoint', 'Data Elements Collected', 'Primary Purpose'],
      rows: [
        [
          'Project Inquiry Form (/contact)',
          'Full name, company name, business email, website URL, service of interest, currency & budget range, project requirements, and request IP address.',
          'Evaluate project scope, prepare proposals, respond to inquiries, and prevent automated spam or abuse.',
        ],
        [
          'Careers & Applications (/careers)',
          'Full name, email, phone & alternate phone, city/location, LinkedIn/GitHub/portfolio URLs, work experience, current company & designation, expected salary, notice period, qualifications, skills, cover letter, and uploaded Resume/CV (PDF or DOCX).',
          'Assess candidate qualifications, schedule interviews, and manage recruitment pipelines.',
        ],
        [
          'Direct Communications',
          `Messages, call details, and attachments shared via ${SITE.email}, ${SITE.phone}, or WhatsApp.`,
          'Provide technical consultations, support, and ongoing client communication.',
        ],
        [
          'Automated Technical Data',
          'Browser type, device metadata, referring URLs, pages viewed, and interaction events.',
          'Maintain site security, diagnose errors, and measure campaign effectiveness.',
        ],
      ],
    },
  },
  {
    id: 'how-we-use-data',
    number: '03',
    title: 'How We Use Your Information',
    paragraphs: [
      'We process personal data strictly for legitimate business, operational, and recruitment purposes:',
    ],
    bullets: [
      {
        label: 'Responding to Inquiries',
        text: 'Reviewing your software, ERP, mobile, AI automation, or data service requirements and delivering tailored technical estimates.',
      },
      {
        label: 'Recruitment & Hiring',
        text: 'Evaluating job applications, verifying professional backgrounds, and sending interview invitations or status updates.',
      },
      {
        label: 'Security & Abuse Prevention',
        text: 'Applying rate limiting, IP-based throttling, and honeypot verification to protect our forms and APIs from automated abuse.',
      },
      {
        label: 'Website Analytics & Measurement',
        text: 'Understanding how visitors discover our services and measuring the performance of our contact funnel.',
      },
      {
        label: 'Legal Compliance',
        text: 'Fulfilling statutory obligations, enforcing agreements, and protecting the rights and safety of our team and clients.',
      },
    ],
  },
  {
    id: 'cookies-tracking',
    number: '04',
    title: 'Cookies, Analytics & Tracking Technologies',
    paragraphs: [
      'We use a focused set of measurement and tag-management tools to understand site performance and ad attribution. We do not run invasive cross-site behavioral profiling networks.',
    ],
    bullets: [
      {
        label: 'Google Tag Manager (GTM)',
        text: 'We load Google Tag Manager (container ID GTM-58WHBMZD) across our site to manage analytics tags and measure page performance without slowing down page rendering.',
      },
      {
        label: 'Meta Pixel (Contact Page)',
        text: 'On our /contact page, we use the Meta Pixel (ID 4591858157703915) to record PageView events and Lead conversion events when a valid project inquiry form is submitted. This helps us measure the effectiveness of our outreach campaigns.',
      },
      {
        label: 'Managing Your Preferences',
        text: 'You can block or clear cookies and tracking scripts at any time through your browser settings, private browsing modes, or platform-level ad preference controls (such as Meta Ad Preferences or Google Analytics opt-out tools).',
      },
    ],
  },
  {
    id: 'service-providers',
    number: '05',
    title: 'Service Providers & Data Sharing',
    paragraphs: [
      'We do not sell or rent your personal data. We share information only with trusted infrastructure and communication sub-processors bound by confidentiality obligations, or when required by law:',
    ],
    bullets: [
      {
        label: 'Database & Cloud Hosting',
        text: 'Project inquiry records and recruitment applications are stored securely in managed cloud PostgreSQL infrastructure (Neon) and private server storage.',
      },
      {
        label: 'Email & Notification Delivery',
        text: 'Inquiry notifications and candidate interview emails are routed through FormSubmit and Resend so our engineering and hiring teams can respond promptly.',
      },
      {
        label: 'Legal & Regulatory Requests',
        text: 'We may disclose information if required by applicable law, court order, or governmental regulation, or to protect against fraud and security threats.',
      },
    ],
  },
  {
    id: 'ai-data-confidentiality',
    number: '06',
    title: 'AI Data Services & Client Confidentiality',
    paragraphs: [
      'Because Techverse Infotech provides custom software engineering, enterprise ERP development, and AI data annotation/labelling services, we maintain strict boundaries between website visitor data and client delivery environments.',
      'All client datasets, training corpora, proprietary source code, and business records processed during commercial engagements are isolated per client, governed by written NDAs/MSAs, and never repurposed to train public or third-party AI models.',
    ],
  },
  {
    id: 'security-retention',
    number: '07',
    title: 'Data Security & Retention',
    paragraphs: [
      'We implement technical and organizational safeguards designed to protect personal information against unauthorized access, alteration, or loss:',
    ],
    bullets: [
      {
        label: 'Transport & Access Controls',
        text: 'All website traffic is encrypted in transit via HTTPS/TLS. Administrative access to inquiry and recruitment records requires authenticated sessions.',
      },
      {
        label: 'Private Resume Storage',
        text: 'Uploaded CVs and resumes are stored in private storage locations rather than public web directories.',
      },
      {
        label: 'Retention Periods',
        text: 'Project inquiry records are retained as long as necessary to support commercial discussions and follow-ups. Candidate applications are retained during active recruitment cycles and deleted promptly upon verified request.',
      },
    ],
  },
  {
    id: 'international-transfers',
    number: '08',
    title: 'International Data Transfers',
    paragraphs: [
      `${SITE.name} operates from ${SITE.address}. Depending on the cloud hosting and email delivery regions used by our sub-processors, your information may be processed in jurisdictions outside your country of residence, including India, the United States, or the European Economic Area.`,
      'Where international transfers occur, we rely on reputable providers that maintain industry-standard security certifications and contractual data protection commitments.',
    ],
  },
  {
    id: 'your-rights',
    number: '09',
    title: 'Your Privacy Rights',
    paragraphs: [
      'Depending on your location—including under India’s Digital Personal Data Protection Act (DPDP Act, 2023), the EU/UK GDPR, or applicable US state privacy laws—you may have the right to:',
    ],
    bullets: [
      {
        label: 'Access & Portability',
        text: 'Request a summary or copy of the personal data we hold about you.',
      },
      {
        label: 'Correction & Updating',
        text: 'Request correction of inaccurate or incomplete contact or application details.',
      },
      {
        label: 'Erasure & Deletion',
        text: 'Request deletion of your project inquiry or career application records where no overriding legal obligation requires retention.',
      },
      {
        label: 'Withdraw Consent',
        text: 'Withdraw consent previously given for recruitment processing or optional communications.',
      },
    ],
  },
  {
    id: 'childrens-privacy',
    number: '10',
    title: 'Children’s Privacy',
    paragraphs: [
      'Our website, enterprise software services, and careers portal are intended for business professionals and adult applicants. We do not knowingly collect personal information from individuals under the age of 18. If you believe a minor has submitted personal data to us, please contact us so we can delete it promptly.',
    ],
  },
  {
    id: 'policy-updates',
    number: '11',
    title: 'Updates to This Policy',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect changes in our services, tracking technologies, or legal requirements. Any updates will be posted on this page with a revised "Last Updated" date.',
    ],
  },
  {
    id: 'contact-grievance',
    number: '12',
    title: 'Contact & Grievance Officer',
    paragraphs: [
      'If you have questions about this Privacy Policy, wish to exercise your data rights, or need to raise a privacy concern, please reach out directly to our team:',
    ],
    bullets: [
      {
        label: 'Email',
        text: SITE.email,
      },
      {
        label: 'Phone / WhatsApp',
        text: SITE.phone,
      },
      {
        label: 'Office Location',
        text: `${SITE.name}, ${SITE.address}`,
      },
    ],
  },
];

export const privacyFaqs = [
  {
    q: 'How do I request deletion of my project inquiry or resume?',
    a: `Send an email to ${SITE.email} from the address you used to submit your inquiry or application (include your application reference number if applicable). We will verify your request and remove your records from our active database and file storage.`,
  },
  {
    q: 'Are client AI datasets or source code used to train public models?',
    a: 'No. Client datasets, annotations, and proprietary codebases are handled strictly within isolated project environments under NDA/MSA terms and are never shared across clients or used for public model training.',
  },
  {
    q: 'How can I opt out of Meta Pixel or Google Tag Manager tracking?',
    a: 'You can disable third-party scripts and cookies in your browser privacy settings, use content-blocking extensions, or adjust your ad preferences directly within your Google and Meta account settings. Our contact form continues to work normally even if tracking scripts are blocked.',
  },
] as const;
