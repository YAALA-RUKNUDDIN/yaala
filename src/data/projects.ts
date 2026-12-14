export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  role: string;
  badge: string;
  tagline: string;
  description: string;
  deliverables: string[];
  type: 'security' | 'utility' | 'ai' | 'professional';
  aspectRatio?: string;
  bgGradient: string;
  accentColor: string;
  featured?: boolean;
  link?: string;
  github?: string;
  image?: string;
  imageGrid?: string;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'noonline',
    number: '01',
    title: 'NOONLINE',
    category: 'Global Timezone & Travel Tool',
    year: '2026',
    role: 'Full-Stack Design & Engineering',
    badge: 'Daily Utility',
    tagline: 'Global team overlap fairness engine, DST drift detector & jet-lag shift planner.',
    description:
      'Scores all 48 half-hour UTC windows across 2–6 global cities using server-side ICU IANA timezone rules, flags upcoming 30-day Daylight Saving Time drift, exports RFC 5545 .ics calendar invites, and builds 3-day circadian jet-lag protocols.',
    deliverables: ['Next.js 15', 'TypeScript', 'IANA DST Engine', '.ics Export', 'Jet-Lag Planner'],
    type: 'utility',
    bgGradient: 'from-[#0D1628] via-[#13203A] to-[#09101F]',
    accentColor: '#2451E8',
    featured: true,
    link: 'https://noonline.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/noonline',
  },
  {
    id: 'clawback',
    number: '02',
    title: 'CLAWBACK',
    category: 'LegalTech & Consumer Finance',
    year: '2026',
    role: 'Full-Stack Design & Engineering',
    badge: 'Daily Utility',
    tagline: 'Contract, lease, and Terms of Service trap detector with pushback redlines.',
    description:
      'Flags 17 legal and financial traps across auto-renewals, IP grabs, non-competes, mandatory arbitration, and uncapped indemnity. Extracts every dollar figure and notice deadline into one ledger and diffs two contract drafts side by side.',
    deliverables: ['Next.js 15', 'TypeScript', 'Clause Analyzer', 'Redline Diff', 'Counter-Clauses'],
    type: 'utility',
    bgGradient: 'from-[#2A1014] via-[#4A141C] to-[#1B0B0D]',
    accentColor: '#C84B55',
    featured: true,
    link: 'https://clawback-eight-woad.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/clawback',
  },
  {
    id: 'franked',
    number: '03',
    title: 'FRANKED',
    category: 'Cybersecurity & Email Auth',
    year: '2026',
    role: 'Full-Stack Design & Engineering',
    badge: 'Security Tool',
    tagline: 'Live email domain spoofing auditor & RFC 5322 raw header forensic inspector.',
    description:
      'Runs live DNS-over-HTTPS audits across DMARC, recursive SPF 10-lookup chains, 14+ DKIM selectors, MX fingerprinting, MTA-STS, and BIMI — plus raw email header forensics to catch Reply-To hijacking, display-name spoofing, and relay hop delays.',
    deliverables: ['Next.js 15', 'DNS-over-HTTPS', 'SPF / DKIM / DMARC', 'RFC 5322 Forensics'],
    type: 'security',
    bgGradient: 'from-[#1F1A17] via-[#2D241E] to-[#141210]',
    accentColor: '#C93B22',
    featured: true,
    link: 'https://franked-ruby.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/franked',
  },
  {
    id: 'tripwire',
    number: '04',
    title: 'TRIPWIRE',
    category: 'CI/CD Supply-Chain Security',
    year: '2026',
    role: 'Security Engineering & UI',
    badge: 'Security Tool',
    tagline: 'GitHub Actions workflow security analyzer, attack-path visualizer & SARIF CLI.',
    description:
      'Parses .github/workflows/*.yml into a full YAML AST with exact line mapping to detect supply-chain exploit paths including Pwn Requests, untrusted expression shell injections, and unpinned actions, with deterministic auto-fixes and SARIF 2.1.0 output.',
    deliverables: ['TypeScript', 'YAML AST Analysis', 'Attack-Path Graph', 'SARIF 2.1.0 CLI'],
    type: 'security',
    bgGradient: 'from-[#14191D] via-[#1E262C] to-[#0D1013]',
    accentColor: '#E85D4A',
    featured: true,
    link: 'https://tripwire-pink.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/TRIPWIRE',
  },
  {
    id: 'faultline',
    number: '05',
    title: 'FAULTLINE',
    category: 'AI & Distributed Systems',
    year: '2026',
    role: 'Systems Architecture & AI Engineering',
    badge: 'AI & Systems',
    tagline: 'Multimodal architecture-to-runtime drift, chaos twin & multi-agent causal forensics.',
    description:
      'Unifies architecture diagrams, declared Infrastructure-as-Code YAML, OpenTelemetry-style runtime spans/logs, and SLO telemetry into a single counterfactual chaos twin and multi-agent root-cause investigation workbench.',
    deliverables: ['Python', 'FastAPI', 'Multi-Agent Forensics', 'Chaos Twin', 'OpenTelemetry'],
    type: 'ai',
    bgGradient: 'from-[#17161C] via-[#24212D] to-[#0E0D12]',
    accentColor: '#D4A359',
    featured: true,
    link: 'https://faultline-kappa.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/Faultline',
  },
  {
    id: 'second-look',
    number: '06',
    title: 'SECOND LOOK',
    category: 'Cybersecurity & URL Safety',
    year: '2026',
    role: 'Full-Stack Design & Engineering',
    badge: 'Security Tool',
    tagline: 'Inspect suspicious links before you click without opening the destination.',
    description:
      'Reveals the real hostname a browser will parse and flags common phishing tricks—misleading @ credentials, Punycode homographs, numeric IPs, link shorteners, and custom ports—with zero external network fetches to the target.',
    deliverables: ['Node.js', 'Vercel Functions', 'URL Parser', 'Phishing Heuristics'],
    type: 'security',
    bgGradient: 'from-[#151613] via-[#21231D] to-[#0E0F0C]',
    accentColor: '#D4FF40',
    featured: false,
    link: 'https://second-look-two-sigma.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/second-look',
  },
  {
    id: 'signet',
    number: '07',
    title: 'SIGNET',
    category: 'Cybersecurity Workbench',
    year: '2026',
    role: 'Full-Stack Engineering',
    badge: 'Security Tool',
    tagline: 'Email authentication & spoofing forensics workbench with Punycode detection.',
    description:
      'Live recursive DNS analyzer for SPF, DMARC, DKIM, MX, MTA-STS, and BIMI paired with RFC 5322 email header hop tracing, alignment verification, and Punycode homograph inspection.',
    deliverables: ['TypeScript', 'Vite', 'DNS Forensics', 'Header Alignment'],
    type: 'security',
    bgGradient: 'from-[#141A1B] via-[#1E282A] to-[#0D1112]',
    accentColor: '#4FB0A0',
    featured: false,
    link: 'https://signet-kappa-beryl.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/SIGNet',
  },
  {
    id: 'use-first',
    number: '08',
    title: 'USE FIRST',
    category: 'Everyday Productivity',
    year: '2026',
    role: 'Product Design & Engineering',
    badge: 'Daily Utility',
    tagline: 'Privacy-first pantry tracker sorted by use-by date to cut food waste.',
    description:
      'Sorts household groceries by expiration urgency, tracks consumed items, and keeps every browser inventory private without requiring accounts or cloud lock-in.',
    deliverables: ['JavaScript', 'Local-First State', 'Expiry Sorting', 'Responsive UI'],
    type: 'utility',
    bgGradient: 'from-[#17211B] via-[#223228] to-[#0F1612]',
    accentColor: '#6BAF7E',
    featured: false,
    link: 'https://use-first.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/use-first',
  },
  {
    id: 'pack-index',
    number: '09',
    title: 'PACK INDEX',
    category: 'Travel & Carry-On Utility',
    year: '2026',
    role: 'Product Design & Engineering',
    badge: 'Daily Utility',
    tagline: 'Carry-on packing checklist tracking planned and packed weight against bag limits.',
    description:
      'Helps travelers stay under airline carry-on weight limits by tracking item-by-item planned vs. packed weights with instant budget feedback.',
    deliverables: ['JavaScript', 'Weight Budget Engine', 'Checklist UX', 'Vercel Deploy'],
    type: 'utility',
    bgGradient: 'from-[#1C1915] via-[#2B251F] to-[#12100D]',
    accentColor: '#D99152',
    featured: false,
    link: 'https://pack-index-psi.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/pack-index',
  },
  {
    id: 'mangenesis',
    number: '10',
    title: 'MANGENESIS',
    category: 'AI & Data Forecasting',
    year: '2026',
    role: 'AI / Full-Stack Developer',
    badge: 'AI & Systems',
    tagline: 'AI-powered manganese exploration & production forecasting platform.',
    description:
      'Interactive forecasting and geological exploration dashboard combining mineral production analytics with predictive modeling for manganese supply workflows.',
    deliverables: ['JavaScript', 'Forecasting UI', 'Data Visualization', 'Vercel Deployment'],
    type: 'ai',
    bgGradient: 'from-[#181B20] via-[#232830] to-[#101216]',
    accentColor: '#8EADC7',
    featured: false,
    link: 'https://mangenesis-v2.vercel.app',
    github: 'https://github.com/YAALA-RUKNUDDIN/Mangenesis',
  },
  {
    id: 'ownly',
    number: '11',
    title: 'OWNLY 1.0',
    category: 'Consumer AI Assistant',
    year: '2026',
    role: 'Creator & Python Developer',
    badge: 'AI & Systems',
    tagline: 'Privacy-first post-purchase ownership assistant for warranties and return windows.',
    description:
      'Remembers what consumers forget after buying a product: expiring warranties, closing return windows, invoices, service schedules, maintenance alerts, and repairs.',
    deliverables: ['Python', 'Warranty Tracking', 'Document Organization', 'Reminder Engine'],
    type: 'ai',
    bgGradient: 'from-[#19171E] via-[#26222E] to-[#110F14]',
    accentColor: '#B59AD6',
    featured: false,
    github: 'https://github.com/YAALA-RUKNUDDIN/OWNLY-1.0',
  },
  {
    id: 'q-graphy',
    number: '12',
    title: 'Q-GRAPHY',
    category: 'Design & Digital Products',
    year: '2025 — Present',
    role: 'Design & Digital Product Intern',
    badge: 'Professional Experience',
    tagline: 'Multi-disciplinary digital systems, UI/UX production & AI creative workflows.',
    description:
      'Working across comprehensive digital product lifecycles — from brand systems and UI/UX design to modern web implementations, social visual narratives, and structured prompt engineering pipelines.',
    deliverables: ['UI/UX Design', 'Frontend Development', 'Brand Systems', 'AI Creative Workflows'],
    type: 'professional',
    bgGradient: 'from-[#1E1B18] via-[#2A2421] to-[#141210]',
    accentColor: '#D4B996',
    featured: false,
    link: '#experience',
  },
  {
    id: 'nova-aitm',
    number: '13',
    title: 'NOVA',
    category: 'Brand Identity & Logo Design',
    year: '2025',
    role: 'Lead Brand & Identity Designer',
    badge: 'Identity Design',
    tagline: 'Official logo & visual identity for AITM CSE (AIML & Data Science Forum).',
    description:
      'Designed the official logomark and visual identity system for NOVA — the student forum of AITM under the Department of Computer Science & Engineering for AIML & Data Science.',
    deliverables: ['Logo Design', 'Geometric Grid System', 'Visual Identity Specs', 'Vector Assets'],
    type: 'professional',
    bgGradient: 'from-[#141026] via-[#1E1738] to-[#0D0B18]',
    accentColor: '#6366F1',
    featured: false,
    image: '/images/nova/nova-grid.png',
    imageGrid: '/images/nova/nova-mark.png',
  },
];

export const CAPABILITIES_DATA = [
  {
    id: 'design',
    number: '01',
    title: 'DESIGN',
    summary: 'Crafting intentional interfaces, distinct identities, and clear human experiences.',
    skills: [
      'UI/UX Architecture',
      'Visual & Graphic Design',
      'Brand Identity & Logo Design',
      'Design Systems & Tokens',
      'Creative Direction',
      'Social & Editorial Assets',
      'Interaction & Micro-Motion',
    ],
    highlight: 'Human-centered clarity over decorative noise.',
  },
  {
    id: 'development',
    number: '02',
    title: 'DEVELOPMENT',
    summary: 'Bridging high-craft aesthetics with robust, performant engineering.',
    skills: [
      'Frontend Architecture',
      'Next.js / React / TypeScript',
      'Tailwind CSS & CSS Systems',
      'Python Scripting & Tools',
      'Java Engineering',
      'Responsive Fluid Layouts',
      'GSAP / Framer Motion Animations',
    ],
    highlight: 'Clean codebases that scale with modular design.',
  },
  {
    id: 'digital-products',
    number: '03',
    title: 'DIGITAL PRODUCTS',
    summary: 'Taking concepts from nascent spark to polished, functional web products.',
    skills: [
      'End-to-End Product Creation',
      'Website Architecture & Deployment',
      'Website Management & Maintenance',
      'Content Systems & Taxonomies',
      'Performance Optimization',
      'Conversion & User Flow Strategy',
    ],
    highlight: 'Products built to be intuitive, swift, and reliable.',
  },
  {
    id: 'ai-creative',
    number: '04',
    title: 'AI & PROMPT ENGINEERING',
    summary: 'Expanding creative boundaries through structured, reproducible AI workflows.',
    skills: [
      'Structured Prompt Engineering',
      'Context & Constraint Modeling',
      'AI-Assisted UI/UX Ideation',
      'Generative Visual Pipelines',
      'Creative Workflow Automation',
      'Predictable Multi-Turn Generation',
    ],
    highlight: 'Speaking the precise language models require for excellence.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'ASK WHY',
    subtitle: 'Deconstruct the Core Problem',
    description: 'Before drawing a single line or writing code, understand the true user requirement, constraints, and business intent.',
  },
  {
    number: '02',
    title: 'EXPLORE',
    subtitle: 'Broad Divergent Ideation',
    description: 'Generate multiple directions rapidly. Test structural hypotheses and challenge initial assumptions before converging.',
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Complexity into Pure Clarity',
    description: 'Structure intuitive information hierarchies, sculpt bold typography, and establish harmonious visual proportions.',
  },
  {
    number: '04',
    title: 'BUILD',
    subtitle: 'Bring Vision into Living Code',
    description: 'Translate static concepts into fluid, accessible, and high-performance frontend interfaces with solid engineering.',
  },
  {
    number: '05',
    title: 'REFINE',
    subtitle: 'Relentless Iteration & Polish',
    description: 'Test edge cases, fine-tune easing curves, eliminate micro-friction, and optimize assets for zero-lag responsiveness.',
  },
  {
    number: '06',
    title: 'SHIP',
    subtitle: 'Deploy Work That Actually Works',
    description: 'Deliver production-ready digital products that solve real problems and stand out in the ecosystem.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    id: '01',
    heading: 'UNDERSTAND FIRST.',
    detail: 'Great work never begins with assumptions. It begins with active listening, thorough inquiry, and diagnosing the real friction.',
  },
  {
    id: '02',
    heading: 'DESIGN WITH INTENTION.',
    detail: 'Every pixel, space, and typographic choice must earn its place on screen. No arbitrary decoration. No decorative clutter.',
  },
  {
    id: '03',
    heading: 'BUILD WITH PURPOSE.',
    detail: 'A design is only as strong as its execution. We build accessible, responsive, high-performance code that feels alive in your hands.',
  },
  {
    id: '04',
    heading: 'REFINE RELENTLESSLY.',
    detail: 'The difference between average and exceptional is found in the final ten percent of craft, micro-motion, and obsessing over detail.',
  },
];

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/yaala-rukunuddin-226a0926b/',
  email: 'mailto:yaalarukunuddin@gmail.com',
  github: 'https://github.com/YAALA-RUKNUDDIN',
};
