export const ASSETS = {
  leatherCover: '/src/assets/images/passport_leather_cover_1798728590838.jpg',
  portraitPhoto: '/assets/aistudio/Confident_Garden_Portrait_7e4fe533.png',
  postcardEntebbe: '/src/assets/images/postcard_entebbe_1798728589729.jpg',
  stickerBadge: '/src/assets/images/sticker_builder_badge_1798728589630.jpg',
  cuttingMat: '/src/assets/images/cutting_mat_backdrop_1798728589717.jpg',
  devBadges: '/assets/aistudio/image_ef1577e2.png',
} as const;

export const PROFILE = {
  fullName: 'KATO GEOFFREY MUWANGUZI',
  displayName: 'KATO GEOFFREY',
  handle: 'GEOFFKATS',
  firstName: 'KATO',
  roles: ['Senior Full-Stack Engineer', 'Senior Python Backend Engineer'],
  tagline: 'Python · FastAPI · Laravel · PHP · React · PostgreSQL · API Design · Payments · Docker · Linux',
  span: '2021 – Present',
  email: 'katogeoffreyg@gmail.com',
  phone: '+256 792 970 688',
  location: 'Entebbe, Uganda',
  github: 'https://github.com/geoffkats',
  githubDisplay: 'github.com/geoffkats',
  linkedin: 'https://linkedin.com/in/kato-geoffrey',
  linkedinDisplay: 'linkedin.com/in/kato-geoffrey',
  credly: 'https://credly.com/users/kato-geoffrey',
  credlyDisplay: 'credly.com/users/kato-geoffrey',
  repoCount: 36,
  liveSystemCount: 11,
  yearsActive: 6,
  summary:
    'Senior Full-Stack and Python Backend Engineer with continuous production work from 2021 to the present. I design and ship complete web platforms — database schema, backend APIs, authentication, payments, admin workflows, user-facing interfaces, and Linux/Nginx deployment. Delivery runs through Synthilogic Enterprise (2021–Present), after a one-year engagement at Buheeri Group (2021–2022). Python work covers FastAPI services, scikit-learn pipelines, and backend packaging, alongside production Laravel/PHP ecosystems.',
} as const;

export interface MilestoneStamp {
  id: string;
  top: string;
  bottom: string;
  detail: string;
  year: string;
  highlight?: boolean;
  muted?: boolean;
}

export const TIMELINE_STAMPS: MilestoneStamp[] = [
  { id: '2021-buheeri', top: '2021', bottom: 'BUHEERI', year: '2021', detail: 'Launched buheeri.com during a one-year website engagement in Kampala.' },
  { id: '2021-synth', top: '2021', bottom: 'SYNTH', year: '2021', detail: 'Founded Synthilogic Enterprise — continuous founder engineering practice.' },
  { id: '2022-php', top: '2022', bottom: 'LARAVEL', year: '2022', detail: 'Standardized production delivery on Laravel, PHP, PostgreSQL & MySQL.' },
  { id: '2023-api', top: '2023', bottom: 'APIs', year: '2023', detail: 'Built reusable RBAC, accounting, and REST API contract patterns.', muted: true },
  { id: '2024-code', top: '2024', bottom: 'ACADEMY', year: '2024', detail: 'Shipped codeacademyug.org, CodeCamp LMS (200+ learners) & Accounts.' },
  { id: '2024-maids', top: '2024', bottom: 'MAIDS HUB', year: '2024', detail: 'Integrated MTN MoMo, Airtel Money & Flutterwave (~70% faster onboarding).' },
  { id: '2024-glam', top: '2024', bottom: 'CLICKGLAM', year: '2024', detail: 'Evolved SalonGo into Click Glam doorstep beauty booking platform.' },
  { id: '2025-akaat', top: '2025', bottom: 'AKAAT HR', year: '2025', detail: 'Delivered akaattechnologies.com & Akaat HR payroll (NSSF, PAYE, LST).' },
  { id: '2026-stan', top: '2026', bottom: 'STANFORD', year: '2026', detail: 'Completed Stanford University Code in Place Python Programming Certification.' },
  { id: '2026-cisco', top: '2026', bottom: 'CISCO ×3', year: '2026', detail: 'Python Essentials 2, Intro to Cybersecurity & HTML Essentials certifications.' },
  { id: '2026-christos', top: 'NOV 26', bottom: 'CHRISTOS', year: '2026', detail: 'Launched multi-property Laravel platform: Church, College, Publishing & Aim.', highlight: true },
  { id: '2028-bsc', top: '2028', bottom: 'BSc CS', year: '2028', detail: 'BSc Computer Science candidate at University of the People (expected 2028).' },
];

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  kind: string;
  location: string;
  formerly?: string;
  bullets: string[];
  stack: string[];
  url?: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'synthilogic',
    organization: 'Synthilogic Enterprise',
    role: 'Founder & Senior Software Engineer',
    period: '2021 – Present',
    kind: 'Founder practice',
    location: 'Uganda',
    bullets: [
      'Own full-stack & backend architecture for client platforms: data models, APIs, authentication, payments, deployment, and production support.',
      'Set engineering standards and take production responsibility for live academy, payroll, booking, accounting, and ministry systems.',
    ],
    stack: ['Laravel', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Linux'],
  },
  {
    id: 'christos-rhema',
    organization: 'Christos Rhema Church & Agapao International Ministries',
    role: 'Software Engineer',
    period: 'Nov 2026 – Present',
    kind: 'Client engagement',
    location: 'Kampala, Uganda',
    url: 'https://christosrhemachurch.org',
    bullets: [
      'Architected and launched the multi-property Laravel platform at christosrhemachurch.org, covering CMS, sermons, prayer, giving, branches, church TV, and audit logging.',
      'Connected Rhema College, Rhema Publishing, and Woman of Substance to the same shared users, content, media, permissions, and audit logging model.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'RBAC', 'Audit Logging', 'CMS'],
  },
  {
    id: 'akaat',
    organization: 'Akaat Technologies',
    role: 'IT Manager & Product Engineer',
    period: '2025 – Present',
    kind: 'Client engagement',
    location: 'Kampala, Uganda',
    url: 'https://akaattechnologies.com',
    bullets: [
      'Owned the full product lifecycle and backend delivery, from requirements and architecture through deployment and support.',
      'Built the company platform at akaattechnologies.com and Akaat HR payroll services for employee records, attendance, leave, salary runs, NSSF, PAYE, LST, payslips, and confidential payroll reports.',
    ],
    stack: ['Laravel', 'PostgreSQL', 'Payroll Engine', 'NSSF/PAYE/LST', 'RBAC'],
  },
  {
    id: 'code-academy',
    organization: 'Code Academy Uganda',
    role: 'Full-Stack Developer & Facilitator',
    period: '2024 – Present',
    kind: 'Client engagement',
    location: 'Kampala, Uganda',
    url: 'https://codeacademyug.org',
    bullets: [
      'Built and launched codeacademyug.org for memberships, holiday camps, admissions, programs, events, shop, and an AI admissions assistant.',
      'Architected the LMS at codecamp.codeacademyug.org for 200+ active learners, with 14 published courses, 132 lessons, progress, quizzes, certificates, and instructor review — reducing admin overhead by ~40%.',
      'Built accounts.codeacademyug.org for income, expenses, invoicing, assets, budgets, payroll, and audit-ready financial reports.',
      'Optimized PostgreSQL queries, mentored junior developers, established Git branching workflows, and managed Linux/Nginx infrastructure at 99.5%+ uptime.',
    ],
    stack: ['Laravel', 'PostgreSQL', 'LMS', 'Accounting', 'Linux/Nginx', 'AI Assistant'],
  },
  {
    id: 'royal-maids',
    organization: 'Royal Maids Hub',
    role: 'Full-Stack Developer',
    period: '2024 – Present',
    kind: 'Client engagement',
    location: 'Kampala, Uganda',
    bullets: [
      'Developed a domestic services marketplace from database schema design through API contracts and frontend integration.',
      'Integrated MTN MoMo, Airtel Money, and Flutterwave, and automated worker onboarding, reducing manual processing time by ~70%.',
    ],
    stack: ['REST APIs', 'MTN MoMo', 'Airtel Money', 'Flutterwave', 'MySQL'],
  },
  {
    id: 'click-glam',
    organization: 'Click Glam',
    formerly: 'Formerly SalonGo',
    role: 'Software Engineer',
    period: '2024 – Present',
    kind: 'Client engagement',
    location: 'Kampala, Uganda',
    url: 'https://clickglams.com',
    bullets: [
      'Evolved SalonGo into Click Glam at clickglams.com with service selection, beautician matching, time slots, location pin, and MTN MoMo or Airtel Money deposit or full payment.',
    ],
    stack: ['Booking Engine', 'Laravel', 'MTN MoMo', 'Airtel Money', 'Geo Pin'],
  },
  {
    id: 'buheeri',
    organization: 'Buheeri Group',
    role: 'Web Developer',
    period: '2021 – 2022',
    kind: '1 year · Website engagement',
    location: 'Kampala, Uganda',
    url: 'https://buheeri.com',
    bullets: ['Designed and developed the company website at buheeri.com.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
];

export type SystemCategory = 'All' | 'LMS' | 'HR & Finance' | 'Marketplaces' | 'Ministry' | 'Corporate';

export interface ProductionSystem {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  category: Exclude<SystemCategory, 'All'>;
  summary: string;
  backendRole: string;
  year: string;
  highlight?: string;
}

export const PRODUCTION_SYSTEMS: ProductionSystem[] = [
  {
    id: 'code-academy-site',
    name: 'Code Academy Uganda',
    url: 'https://codeacademyug.org',
    displayUrl: 'codeacademyug.org',
    category: 'LMS',
    summary: 'Public academy site, memberships, camps, admissions, shop, AI assistant.',
    backendRole: 'Memberships, camps, admissions, shop, and AI admissions assistant.',
    year: '2024',
  },
  {
    id: 'code-academy-lms',
    name: 'Code Academy eLearning',
    url: 'https://codecamp.codeacademyug.org',
    displayUrl: 'codecamp.codeacademyug.org',
    category: 'LMS',
    summary: 'LMS with 14 published courses, 132 lessons, quizzes, progress, and certificates.',
    backendRole: 'LMS backend for courses, progress, quizzes, certificates, and instructor review.',
    year: '2024',
    highlight: '200+ learners · ~40% less admin overhead',
  },
  {
    id: 'code-academy-accounts',
    name: 'Code Academy Accounts',
    url: 'https://accounts.codeacademyug.org',
    displayUrl: 'accounts.codeacademyug.org',
    category: 'HR & Finance',
    summary: 'Accounting, invoicing, budgets, assets, payroll, and audit-ready financial reports.',
    backendRole: 'Accounting, invoicing, budgets, assets, payroll, and financial reports.',
    year: '2024',
  },
  {
    id: 'akaat-tech',
    name: 'AKAAT Technologies',
    url: 'https://akaattechnologies.com',
    displayUrl: 'akaattechnologies.com',
    category: 'Corporate',
    summary: 'Company platform for services, shop, print orders, training, and login.',
    backendRole: 'End-to-end platform architecture, commerce orders, and auth.',
    year: '2025',
  },
  {
    id: 'akaat-hr',
    name: 'Akaat HR Payroll',
    url: 'https://akaathr.akaattechnologies.com',
    displayUrl: 'akaathr.akaattechnologies.com',
    category: 'HR & Finance',
    summary: 'HR, attendance, leave, payroll runs, NSSF, PAYE, LST, and payslips.',
    backendRole: 'HR, attendance, leave, payroll runs, NSSF, PAYE, LST, and payslips.',
    year: '2025',
    highlight: 'Statutory Uganda payroll engine',
  },
  {
    id: 'click-glam',
    name: 'Click Glam',
    url: 'https://clickglams.com',
    displayUrl: 'clickglams.com',
    category: 'Marketplaces',
    summary: 'Doorstep beauty booking, beautician matching, time slots, and Mobile Money payment.',
    backendRole: 'Booking, beautician matching, and MTN MoMo / Airtel Money deposit flow.',
    year: '2024',
    highlight: 'Evolved from SalonGo',
  },
  {
    id: 'christos-rhema',
    name: 'Christos Rhema Church',
    url: 'https://christosrhemachurch.org',
    displayUrl: 'christosrhemachurch.org',
    category: 'Ministry',
    summary: 'Church and Agapao platform: CMS, sermons, prayer, giving, branches, and TV.',
    backendRole: 'Multi-property CMS, permissions, sermons, prayer, giving, and branches.',
    year: '2026',
    highlight: 'Multi-property shared RBAC',
  },
  {
    id: 'rhema-college',
    name: 'Rhema College',
    url: 'https://rhemacollege.org',
    displayUrl: 'rhemacollege.org',
    category: 'LMS',
    summary: 'Bible college LMS for Foundation School and the one-year course.',
    backendRole: 'Shared ministry auth, courses, media, and learner permissions.',
    year: '2026',
  },
  {
    id: 'rhema-publishing',
    name: 'Rhema Publishing',
    url: 'https://rhemapublishing.org',
    displayUrl: 'rhemapublishing.org',
    category: 'Ministry',
    summary: 'Devotionals, articles, books, and request-and-confirm bookstore.',
    backendRole: 'Publishing catalog, articles, and order confirmation workflow.',
    year: '2026',
  },
  {
    id: 'woman-of-substance',
    name: 'Woman of Substance',
    url: 'https://aimwomanofsubstance.org',
    displayUrl: 'aimwomanofsubstance.org',
    category: 'Ministry',
    summary: 'Women’s ministry site for gatherings, journal stories, and contact.',
    backendRole: 'Shared ministry CMS, media library, and publishing roles.',
    year: '2026',
  },
  {
    id: 'buheeri-group',
    name: 'Buheeri Group',
    url: 'https://buheeri.com',
    displayUrl: 'buheeri.com',
    category: 'Corporate',
    summary: 'Company website developed during a one-year engagement.',
    backendRole: 'First production client engagement (2021–2022).',
    year: '2021',
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  stack: string[];
  url: string;
  displayUrl: string;
  description: string;
  highlights: string[];
  featuredMetric?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'signalforge',
    name: 'SignalForge',
    subtitle: 'Compound-to-Gene Prediction Service & Translational Analytics',
    stack: ['Python 3.12', 'FastAPI', 'scikit-learn', 'RDKit', 'React', 'TypeScript', 'Docker'],
    url: 'https://github.com/geoffkats/signalforge-demo',
    displayUrl: 'github.com/geoffkats/signalforge-demo',
    description:
      'Built a FastAPI prediction service and scikit-learn pipeline for chemical and gene-expression analysis, with JWT auth, rate limiting, Docker serving, and a React interface for batch results.',
    highlights: [
      'Raised a Random Forest baseline to 71% accuracy by filtering noisy labels, restoring gene features, and training across multiple compounds.',
      'Production-ready serving with JWT auth, rate limiting, and Docker containers.',
    ],
    featuredMetric: '71% RF Accuracy',
  },
  {
    id: 'agriassist',
    name: 'AgriAssist',
    subtitle: 'AI Agricultural Ecosystem Platform',
    stack: ['Next.js', 'TypeScript', 'Google Genkit'],
    url: 'https://github.com/geoffkats/AgriAssist',
    displayUrl: 'github.com/geoffkats/AgriAssist',
    description:
      'Designed a multi-sided marketplace connecting farmers, agri-experts, buyers, and investors with advisory and crop forecasting.',
    highlights: [
      'Multi-role marketplace workflow spanning advisory, crop forecasting, and buyer matching.',
    ],
  },
  {
    id: 'queueflow',
    name: 'QueueFlow',
    subtitle: 'Digital Queue Management System',
    stack: ['React', 'Firebase', 'PWA'],
    url: 'https://github.com/geoffkats/QueueFlow',
    displayUrl: 'github.com/geoffkats/QueueFlow',
    description:
      'Built a real-time queue platform for hospitals, banks, and service points, with priority handling, wait-time estimates, and WhatsApp notifications.',
    highlights: [
      'Offline-ready Progressive Web App with real-time priority queue routing.',
    ],
  },
  {
    id: 'clerk',
    name: 'Clerk',
    subtitle: 'Python AI Agent Platform',
    stack: ['Python', 'FastAPI', 'Docker', 'MCP'],
    url: 'https://github.com/geoffkats/clerk',
    displayUrl: 'github.com/geoffkats/clerk',
    description:
      'Packaged Clerk on the open-source CoPaw foundation, with a FastAPI backend, Docker serving, Google Workspace integrations, and Mobile Money tooling.',
    highlights: [
      'MCP tooling connecting Google Workspace and East African Mobile Money workflows.',
    ],
  },
  {
    id: 'speed-detector',
    name: 'Speed Detector',
    subtitle: 'Traffic Analytics Platform',
    stack: ['Python 3.12', 'FastAPI', 'pytest', 'Docker', 'GitHub Actions'],
    url: 'https://github.com/geoffkats/speed-detector',
    displayUrl: 'github.com/geoffkats/speed-detector',
    description:
      'Started a Python 3.12 rewrite with packaging, typing, tests, and CI, planned around a FastAPI dashboard and calibrated speed analytics.',
    highlights: [
      'Strict typing, pytest coverage, and automated GitHub Actions CI pipeline.',
    ],
  },
];

export interface SkillTimelineItem {
  id: string;
  year: string;
  startYearIdx: number; // 0 = 2021 ... 5 = 2026
  label: string;
  sublabel: string;
  bg: string;
  dotColor: string;
  glyph: 'php' | 'db' | 'react' | 'python' | 'docker';
}

export const SKILL_TIMELINE: SkillTimelineItem[] = [
  { id: 'laravel', year: '2021', startYearIdx: 0, label: 'LARAVEL & PHP', sublabel: 'Multi-property APIs', bg: '#cfd3c6', dotColor: '#4c755e', glyph: 'php' },
  { id: 'postgres', year: '2021', startYearIdx: 0, label: 'SQL & POSTGRES', sublabel: 'Schemas & Ledgers', bg: '#e8e4da', dotColor: '#d97706', glyph: 'db' },
  { id: 'react', year: '2023', startYearIdx: 2, label: 'REACT & TS', sublabel: 'Next, Vue, Livewire', bg: '#b2c8ee', dotColor: '#3d51ec', glyph: 'react' },
  { id: 'python', year: '2024', startYearIdx: 3, label: 'FASTAPI & PY', sublabel: 'ML, RDKit, MCP', bg: '#d4c9ee', dotColor: '#cb444d', glyph: 'python' },
  { id: 'docker', year: '2025', startYearIdx: 4, label: 'DOCKER & OPS', sublabel: 'Linux, Nginx, CI/CD', bg: '#f4df9e', dotColor: '#cb444d', glyph: 'docker' },
];

export const SKILL_GROUPS = [
  { title: 'Python Backend', items: ['Python', 'FastAPI', 'Pydantic', 'REST APIs', 'JWT auth'] },
  { title: 'Full-Stack Frameworks', items: ['Laravel', 'PHP', 'Livewire', 'Inertia', 'React', 'Filament', 'Next.js', 'Vue.js'] },
  { title: 'Languages', items: ['PHP', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Go'] },
  { title: 'Data & ML', items: ['SQL', 'PostgreSQL', 'MySQL', 'Redis', 'scikit-learn', 'RDKit', 'pandas'] },
  { title: 'DevOps & Cloud', items: ['Docker', 'Linux', 'Nginx', 'CI/CD', 'Git', 'pytest', 'GitHub Actions', 'GCP Cloud Run'] },
  { title: 'Core Systems', items: ['LMS backends', 'Accounting', 'Payroll', 'Booking', 'CMS', 'Mobile Money'] },
] as const;

export const EDUCATION = [
  {
    id: 'uopeople',
    title: 'BSc Computer Science',
    issuer: 'University of the People',
    year: 'Expected 2028',
    kind: 'Degree',
  },
  {
    id: 'stanford',
    title: 'Python Programming Certification',
    issuer: 'Stanford University — Code in Place',
    year: '2026',
    kind: 'Certification',
  },
] as const;

export const CERTIFICATIONS = [
  { id: 'py2', title: 'Python Essentials 2', issuer: 'Cisco / OpenEDG Python Institute', year: '2026', code: 'CISCO · PY2' },
  { id: 'cyber', title: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2026', code: 'CISCO · SEC' },
  { id: 'html', title: 'HTML Essentials', issuer: 'Cisco / JS Institute', year: '2026', code: 'CISCO · HTML' },
  { id: 'web', title: 'Web Designing (Advanced)', issuer: 'StudySection', year: '2021', code: 'WEB · ADV' },
] as const;

export const FOOTPRINT_MATRIX = [
  { year: '2021', cells: [1, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1, 1], note: 'Buheeri Group · Synthilogic founded' },
  { year: '2022', cells: [1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0], note: 'Web engineering & client API foundations' },
  { year: '2023', cells: [0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0], note: 'Laravel/PHP & React full-stack delivery' },
  { year: '2024', cells: [2, 2, 3, 2, 3, 2, 3, 3, 2, 2, 2, 2], note: 'Code Academy LMS, Accounts, Royal Maids, Click Glam' },
  { year: '2025', cells: [2, 2, 3, 3, 2, 3, 3, 3, 2, 3, 2, 3], note: 'Akaat Technologies & Akaat HR Payroll' },
  { year: '2026', cells: [3, 2, 3, 3, 3, 3, 2, 3, 3, 3, 4, 3], note: 'Stanford, Cisco ×3, SignalForge, Christos Rhema ×4' },
] as const;

export const ARCHIVE_2026 = [
  { id: 'detective-cli', month: 'JAN 2026', title: 'Detective CLI · DEV Challenge', detail: 'Published “Detective: A Digital Forensics CLI Built with GitHub Copilot CLI” (#devchallenge · #githubcopilot · 13 reactions).' },
  { id: 'stanford', month: '2026', title: 'Stanford Code in Place', detail: 'Completed the Stanford University Python Programming Certification while shipping production client systems.' },
  { id: 'cisco', month: '2026', title: 'Cisco Triple Credential', detail: 'Earned Python Essentials 2 (OpenEDG), Introduction to Cybersecurity, and HTML Essentials certifications.' },
  { id: 'signalforge', month: '2026', title: 'SignalForge ML Milestone', detail: 'Raised Random Forest compound-to-gene accuracy to 71% with noise filtering, feature restoration, and JWT/Docker serving.' },
  { id: 'clerk-speed', month: '2026', title: 'Clerk AI & Speed Detector', detail: 'Packaged Clerk AI agent (FastAPI, Docker, MCP, Mobile Money tooling) and started Python 3.12 Speed Detector rewrite.' },
  { id: 'christos', month: 'NOV 2026', title: 'Christos Rhema Ecosystem ×4', detail: 'Launched multi-property Laravel platform linking Church, Rhema College, Rhema Publishing & Woman of Substance.' },
] as const;

export const GOALS_2027 = [
  { id: 'ai-agents', code: 'G1', title: 'Ship Production AI Agents', target: 'Take Clerk & MCP workflows from prototype into live business automation with Google Workspace and Mobile Money tools.' },
  { id: 'open-source', code: 'G2', title: 'Grow Public Python Packages', target: 'Finish Speed Detector v1 with full pytest coverage, strict typing, CI releases, and reproducible FastAPI dashboards.' },
  { id: 'degree', code: 'G3', title: 'Advance BSc Computer Science', target: 'Keep continuous momentum at University of the People (expected 2028) while mentoring Code Academy learners.' },
  { id: 'saas', code: 'G4', title: 'Scale East African SaaS', target: 'Expand payroll (NSSF/PAYE/LST), LMS, and booking infrastructure serving more teams across Uganda & beyond.' },
  { id: 'writing', code: 'G5', title: 'Publish Engineering Notes', target: 'Write technical posts sharing real Laravel, FastAPI, PostgreSQL, and Mobile Money lessons from production.' },
  { id: 'cloud', code: 'G6', title: 'Deepen Cloud & Reliability', target: 'Standardize Docker, Cloud Run, observability, and automated backups across all 11+ live production platforms.' },
] as const;

export const CHAPTERS = [
  { id: 0, label: 'Cover', badge: 'FRONT' },
  { id: 1, label: 'Identity', badge: 'Nº 01' },
  { id: 2, label: 'Systems', badge: 'Nº 02' },
  { id: 3, label: 'Impact', badge: 'Nº 03' },
  { id: 4, label: 'Stack', badge: 'Nº 04' },
  { id: 5, label: 'Experience I', badge: 'Nº 05' },
  { id: 6, label: 'Experience II', badge: 'Nº 06' },
  { id: 7, label: 'Live URLs', badge: 'Nº 07' },
  { id: 8, label: 'Projects', badge: 'Nº 08' },
  { id: 9, label: 'Credentials', badge: 'Nº 09' },
  { id: 10, label: '2026 Archive', badge: 'Nº 10' },
  { id: 11, label: '2027 Goals', badge: 'Nº 11' },
  { id: 12, label: 'Exit 2026', badge: 'Nº 12' },
  { id: 13, label: 'Back', badge: 'BACK' },
] as const;
