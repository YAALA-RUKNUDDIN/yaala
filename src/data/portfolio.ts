export type ProjectVisualKey =
  | 'qgraphy'
  | 'noonline'
  | 'clawback'
  | 'franked'
  | 'tripwire'
  | 'faultline'
  | 'mangenesis'
  | 'nova'
  | 'signet'
  | 'second-look'
  | 'use-first'
  | 'pack-index'
  | 'ownly';

export interface ExperienceNode {
  id: string;
  folder: string;
  role: string;
  period: string;
  note: string;
  defaultOpen?: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface PortfolioProject {
  id: string;
  index: string; // '01' .. '13'
  slug: string;
  title: string;
  eyebrow: string;
  kind: string;
  year: string;
  role: string;
  scope: string;
  summary: string;
  problem: string;
  built: string[];
  craftNote: string;
  metrics: ProjectMetric[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  visual: ProjectVisualKey;
  image?: string;
  accentHex: string;
}

export const PROFILE = {
  name: 'YAALA',
  fullName: 'Yaala Ruknuddin',
  tagline: 'Designer × Developer × AI Builder',
  location: 'Bhatkal, Karnataka, India',
  email: 'yaalarukunuddin@gmail.com',
  phone: '+91 9108040708',
  githubUsername: 'YAALA-RUKNUDDIN',
  githubUrl: 'https://github.com/YAALA-RUKNUDDIN',
  linkedinUrl: 'https://www.linkedin.com/in/yaala-rukunuddin-226a0926b/',
  portfolioUrl: 'https://yaalaruknuddin.vercel.app',
  logoMarkWhite: '/images/logo-mark-white.png',
  logoFullWhite: '/images/logo-full-white.png',
  avatar: '/images/profile.jpg',
};

export const EXPERIENCE_TREE: ExperienceNode[] = [
  {
    id: 'qgraphy',
    folder: 'q-graphy/',
    role: 'design & digital product intern',
    period: 'nov 2025 – present',
    note: 'ui/ux, modular frontend systems, brand assets & ai creative pipelines',
    defaultOpen: true,
  },
  {
    id: 'nova',
    folder: 'nova-forum/',
    role: 'lead brand & visual designer · aitm cse (aiml)',
    period: '2025 – present',
    note: 'official geometric logo mark, typographic grid & departmental workshop assets',
  },
  {
    id: 'freelance',
    folder: 'freelance/',
    role: 'web developer · 5+ commercial builds',
    period: '2024 – present',
    note: 'custom storefronts & web properties including rrb foods and truly assam',
  },
  {
    id: 'coding-club',
    folder: 'aitm-coding-club/',
    role: 'public relations lead',
    period: 'jul 2026 – present',
    note: 'campus outreach, technical events & student developer communications',
  },
  {
    id: 'aitm',
    folder: 'aitm-bhatkal/',
    role: 'b.e. computer science (ai & ml) · cgpa 7.8',
    period: '2023 – 2027',
    note: 'anjuman institute of technology and management, vtu',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'qgraphy',
    index: '01',
    slug: 'q-graphy',
    title: 'Q-GRAPHY',
    eyebrow: '~/internship · active',
    kind: 'Design & Product Intern',
    year: '2025–2026',
    role: 'Design & Digital Product Intern',
    scope: 'UI/UX, Frontend Systems & AI Creative Pipelines',
    summary:
      'Working across responsive web engineering, modular UI component systems, brand visuals, and structured AI creative workflows in a live studio production environment.',
    problem:
      'Shipping client web properties, social brand narratives, and product interfaces simultaneously meant design tokens, layout behavior, and asset turnaround had to stay consistent across every touchpoint without slowing down iteration.',
    built: [
      'Maintained and refined 15+ modular responsive frontend components with consistent spacing, typography, and cross-browser layout behavior.',
      'Owned website content architecture and commercial product catalog digitization across active web properties.',
      'Built structured prompt engineering workflows to accelerate creative concepting, brand storyboards, and social visual asset systems.',
      'Bridged Figma design decisions directly into production code so spacing and interaction details survived handoff intact.',
    ],
    craftNote:
      'Design systems only matter when the code matches the intent. Working inside Q-GRAPHY taught me how to balance speed with visual discipline across real client deadlines.',
    metrics: [
      { value: '15+', label: 'Modular UI components maintained' },
      { value: 'Nov 2025', label: 'Active studio internship' },
      { value: 'End-to-End', label: 'Design, frontend & AI assets' },
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Figma', 'Prompt Engineering', 'Brand Systems'],
    visual: 'qgraphy',
    accentHex: '#d4a373',
  },
  {
    id: 'noonline',
    index: '02',
    slug: 'noonline',
    title: 'NOONLINE',
    eyebrow: '~/live · shipped',
    kind: 'Global Timezone Engine',
    year: '2026',
    role: 'Creator, Designer & Full-Stack Engineer',
    scope: 'IANA DST Engine, Fairness Scoring & .ics Calendar Export',
    summary:
      'A global team overlap and meeting fairness planner that calculates exact IANA timezone windows, detects upcoming Daylight Saving Time drift, scores recurring meeting pain across cities, and exports RFC 5545 .ics invites.',
    problem:
      'Distributed teams routinely schedule recurring calls that quietly punish one person at 10 PM every week—and twice a year, staggered US/EU/UK DST shifts break recurring invites by an hour without warning.',
    built: [
      'Live 24-hour multi-city overlap timeline powered by pure IANA timezone math (Intl.DateTimeFormat) with zero hardcoded UTC offsets.',
      'Per-participant pain & fairness scoring that flags late-night or pre-dawn burden and suggests fairer weekly rotation slots.',
      'Automatic DST drift detector forecasting exact upcoming shift dates across America, Europe, Australia, and non-DST regions like India & Japan.',
      'One-click RFC 5545 .ics calendar file export plus a multi-day jet-lag circadian shift planner.',
    ],
    craftNote:
      'Built around a high-contrast Swiss timetable grid so every participant can verify their local hour in two seconds without mental arithmetic.',
    metrics: [
      { value: 'IANA', label: 'Zero-offset DST-accurate math' },
      { value: '.ics', label: 'RFC 5545 calendar export' },
      { value: 'Fairness', label: 'Per-city burden scoring' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'IANA Timezones', 'RFC 5545'],
    liveUrl: 'https://noonline.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/noonline',
    visual: 'noonline',
    accentHex: '#e07a5f',
  },
  {
    id: 'clawback',
    index: '03',
    slug: 'clawback',
    title: 'CLAWBACK',
    eyebrow: '~/live · shipped',
    kind: 'Contract Trap Detector',
    year: '2026',
    role: 'Creator, Designer & Full-Stack Engineer',
    scope: 'Clause Analysis, Financial Ledger & Pushback Redlines',
    summary:
      'Inspects leases, SaaS Terms of Service, freelance agreements, and NDAs to surface auto-renewal traps, unilateral price hikes, hidden cancellation windows, and generates ready-to-send pushback redlines.',
    problem:
      'Everyday contracts bury costly commitments—like 60-day auto-renewal notice windows, non-refundable deposits, or broad IP grabs—inside dense prose that normal people sign without noticing.',
    built: [
      'Deterministic clause analyzer scanning uploaded text or pasted contracts for 18+ high-risk legal and billing trap patterns.',
      'Money & deadline ledger extracting concrete dollar exposure, notice cutoffs, and renewal lock-in dates into a single scannable register.',
      'Side-by-side draft diff & plain-English pushback redline generator so users can reply with concrete edits immediately.',
      'Client-first inspection workflow with clear severity tiers and zero legalese clutter.',
    ],
    craftNote:
      'Styled like an editorial redline dossier—stark paper-and-ink contrast with sharp terracotta flags so real financial traps jump off the page.',
    metrics: [
      { value: '18+', label: 'Contract trap rules & patterns' },
      { value: 'Ledger', label: 'Money & renewal deadline tracker' },
      { value: 'Redlines', label: 'Copy-ready pushback edits' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Clause Parser', 'Diff Engine'],
    liveUrl: 'https://clawback-eight-woad.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/clawback',
    visual: 'clawback',
    accentHex: '#e5675c',
  },
  {
    id: 'franked',
    index: '04',
    slug: 'franked',
    title: 'FRANKED',
    eyebrow: '~/live · security',
    kind: 'Email Spoofing Auditor',
    year: '2026',
    role: 'Creator & Security Tooling Engineer',
    scope: 'Live DNS-over-HTTPS Forensics & RFC 5322 Header Analyzer',
    summary:
      'Live email domain authentication auditor that walks recursive SPF lookup trees (checking the RFC 7208 10-lookup limit), validates DMARC, DKIM, MX, MTA-STS, and BIMI records, and dissects raw RFC 5322 headers.',
    problem:
      'Misconfigured SPF include chains silently exceed the 10-DNS-lookup limit and fail open—allowing attackers to spoof a company domain or causing legitimate mail to land in spam.',
    built: [
      'Recursive DNS-over-HTTPS resolver tracing nested SPF includes/redirects with an exact 10-lookup budget counter and PermError detection.',
      'Full domain posture checks across DMARC enforcement (`p=reject`/`quarantine`/`none`), common DKIM selectors, MX redundancy, MTA-STS policy, and BIMI.',
      'Raw RFC 5322 email header forensics parser reconstructing Received hop latency, TLS encryption per hop, and Authentication-Results alignment.',
      'Actionable copy-paste DNS fix records tailored to the inspected domain.',
    ],
    craftNote:
      'Designed with postal-cancellation precision: every DNS record and hop timestamp reads like an authentic inspection ledger.',
    metrics: [
      { value: '6', label: 'Live DNS & policy protocols' },
      { value: '10-Hop', label: 'Recursive SPF lookup counter' },
      { value: 'RFC 5322', label: 'Raw header hop forensics' },
    ],
    stack: ['Next.js', 'TypeScript', 'DNS-over-HTTPS', 'SPF/DMARC/DKIM', 'RFC 5322'],
    liveUrl: 'https://franked-ruby.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/franked',
    visual: 'franked',
    accentHex: '#4f9d69',
  },
  {
    id: 'tripwire',
    index: '05',
    slug: 'tripwire',
    title: 'TRIPWIRE',
    eyebrow: '~/live · security',
    kind: 'CI/CD Supply-Chain Analyzer',
    year: '2026',
    role: 'Creator & Security Engineer',
    scope: 'GitHub Actions YAML AST, Attack Paths & SARIF 2.1.0',
    summary:
      'Static security analyzer for GitHub Actions workflows that parses YAML into an AST, maps exploitable attack paths, generates deterministic minimal-diff auto-fixes, and exports SARIF 2.1.0 reports.',
    problem:
      'A single unpinned third-party Action, broad `GITHUB_TOKEN` write permission, or untrusted `pull_request_target` expression injection can turn a public repo CI runner into a full supply-chain compromise.',
    built: [
      'AST-based GitHub Actions workflow analyzer flagging unpinned action SHAs, script injections, excessive token scopes, and secret exfiltration paths.',
      'Interactive attack-path graph illustrating how an untrusted PR trigger chains into runner execution and token abuse.',
      'Deterministic auto-fixer producing minimal YAML patches with least-privilege permissions and SHA pinning.',
      'SARIF 2.1.0 output format ready for GitHub Code Scanning integration.',
    ],
    craftNote:
      'Built so developers can drop in any workflow file and see both the exact exploit chain and the clean diff to close it.',
    metrics: [
      { value: 'YAML AST', label: 'Static workflow parser' },
      { value: 'SARIF 2.1', label: 'Code Scanning compatible' },
      { value: 'Auto-Fix', label: 'Deterministic patch diffs' },
    ],
    stack: ['Next.js', 'TypeScript', 'YAML AST', 'GitHub Actions Security', 'SARIF 2.1.0'],
    liveUrl: 'https://tripwire-pink.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/TRIPWIRE',
    visual: 'tripwire',
    accentHex: '#e09f3e',
  },
  {
    id: 'faultline',
    index: '06',
    slug: 'faultline',
    title: 'FAULTLINE',
    eyebrow: '~/live · ai systems',
    kind: 'Drift & Chaos Forensics',
    year: '2026',
    role: 'Lead Engineer & Architect',
    scope: 'Architecture Drift, Chaos Twin & Multi-Agent Forensics',
    summary:
      'Multimodal architecture-to-runtime drift inspector, counterfactual chaos twin, and multi-agent causal forensics platform comparing intended system diagrams against live runtime behavior.',
    problem:
      'Production distributed systems silently drift away from their architectural diagrams—creating undocumented dependencies that only reveal themselves during cascading outages.',
    built: [
      'Architecture-to-runtime reconciliation engine identifying undeclared service edges, bottleneck queues, and single points of failure.',
      'Counterfactual chaos twin simulating node degradation, latency spikes, and retry storms before they hit production.',
      'Multi-agent causal forensics pipeline correlating incident telemetry into ranked root-cause explanations.',
      'Python & FastAPI backend paired with an interactive topology workbench frontend.',
    ],
    craftNote:
      'Focused on turning noisy distributed traces into clear causal graphs engineers can actually reason about under incident pressure.',
    metrics: [
      { value: 'Chaos Twin', label: 'Counterfactual fault simulation' },
      { value: 'FastAPI', label: 'Python forensics engine' },
      { value: 'Causal', label: 'Multi-agent root-cause ranking' },
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'Causal Graphs'],
    liveUrl: 'https://faultline-kappa.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/Faultline',
    visual: 'faultline',
    accentHex: '#d96b43',
  },
  {
    id: 'mangenesis',
    index: '07',
    slug: 'mangenesis',
    title: 'MANGENESIS',
    eyebrow: '~/live · ai & ml',
    kind: 'Mining Analytics Platform',
    year: '2026',
    role: 'Team Lead & AI/ML Engineer',
    scope: 'Supervised ML Models, FastAPI & Operational Dashboard',
    summary:
      'AI-powered manganese exploration and daily production forecasting platform combining Scikit-learn classification/regression models with weather-aware scheduling guidance.',
    problem:
      'Mining site teams lose production days to unanticipated rainfall disruptions, grade variance, and equipment bottlenecks when site logs sit fragmented across spreadsheets.',
    built: [
      'Led a multidisciplinary student team end-to-end from dataset cleaning (Pandas/NumPy) to deployed operational web dashboard.',
      'Trained Scikit-learn classification and regression models to flag promising mineral zones and forecast daily production shortfalls.',
      'Built practical decision-support rules surfacing primary drop drivers (heavy rainfall, haulage delays) with schedule adjustment recommendations.',
      'Served model inference through FastAPI REST endpoints into a responsive React visualization interface.',
    ],
    craftNote:
      'Every prediction is paired with its plain-language operational driver so site managers see why a shortfall is predicted—not just a bare number.',
    metrics: [
      { value: 'Team Lead', label: 'End-to-end ML & web delivery' },
      { value: 'Scikit-Learn', label: 'Classification & forecasting' },
      { value: 'FastAPI', label: 'Real-time inference API' },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'React'],
    liveUrl: 'https://mangenesis-v2.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/Mangenesis',
    visual: 'mangenesis',
    accentHex: '#c89b3c',
  },
  {
    id: 'nova',
    index: '08',
    slug: 'nova',
    title: 'NOVA',
    eyebrow: '~/identity · brand system',
    kind: 'AIML Forum Brand Identity',
    year: '2025–2026',
    role: 'Lead Brand & Visual Identity Designer',
    scope: 'Logo Mark, Geometric Construction Grid & Collateral',
    summary:
      'Complete brand identity system for NOVA—the official Computer Science (AIML & Data Science) student forum at AITM Bhatkal—constructed on a strict diagonal geometric grid.',
    problem:
      'Departmental student forums often end up with inconsistent event posters and clip-art logos that fail to scale from tiny profile badges to auditorium stage banners.',
    built: [
      'Designed the split-monolith geometric N mark anchored by a centered focal node on a 45-degree structural construction grid.',
      'Defined clean logotype proportions, spacing rules, dark/light lockups, and mono-weight typography.',
      'Produced promotional collateral and visual templates for campus AI/ML workshops and technical talks.',
    ],
    craftNote:
      'Built on strict mathematical alignments first so the mark holds its edge whether stamped at 16px on a badge or projected across an auditorium.',
    metrics: [
      { value: '45° Grid', label: 'Geometric logo construction' },
      { value: 'AITM CSE', label: 'Official AIML & DS forum' },
      { value: 'System', label: 'Mark, wordmark & templates' },
    ],
    stack: ['Brand Identity', 'Logo Construction', 'Vector Geometry', 'Typography', 'Visual Direction'],
    visual: 'nova',
    image: '/images/nova/nova-grid.png',
    accentHex: '#7c8cff',
  },
  {
    id: 'signet',
    index: '09',
    slug: 'signet',
    title: 'SIGNET',
    eyebrow: '~/live · security',
    kind: 'Homograph & Auth Workbench',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    scope: 'Recursive DNS Inspection & Punycode Spoof Detection',
    summary:
      'Email authentication and spoofing forensics workbench featuring recursive DNS resolution and Unicode/Punycode homograph lookalike detection.',
    problem:
      'Phishing campaigns exploit visually identical Cyrillic or Latin-extended characters (IDN homographs) alongside weak mail authentication policies to impersonate trusted senders.',
    built: [
      'Punycode & confusable character analyzer flagging mixed-script lookalike domains before users interact with them.',
      'Recursive DNS lookup inspector checking mail authentication records and domain trust signals.',
      'Clear verdict breakdown separating technical anomalies from everyday red flags.',
    ],
    craftNote:
      'Built to make domain forensics fast, readable, and immediately useful without requiring command-line `dig` scripts.',
    metrics: [
      { value: 'IDN / Punycode', label: 'Homograph lookalike detection' },
      { value: 'DNS Trace', label: 'Recursive record verification' },
      { value: 'Zero CLI', label: 'Browser-native workbench' },
    ],
    stack: ['Next.js', 'TypeScript', 'DNS Forensics', 'Punycode / IDN', 'Tailwind CSS'],
    liveUrl: 'https://signet-kappa-beryl.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/SIGNet',
    visual: 'signet',
    accentHex: '#52b788',
  },
  {
    id: 'second-look',
    index: '10',
    slug: 'second-look',
    title: 'SECOND-LOOK',
    eyebrow: '~/live · utility',
    kind: 'Zero-Click Link Inspector',
    year: '2026',
    role: 'Creator & Frontend Engineer',
    scope: 'URL Anatomy Dissection & Phishing Heuristics',
    summary:
      'Inspect suspicious URLs before clicking—dissecting hostnames, subdomain spoofing tricks, encoded parameters, and phishing heuristics without ever visiting the destination.',
    problem:
      'Clicking an unknown link to "see where it goes" already exposes your IP, triggers tracking pixels, or loads credential-harvesting pages.',
    built: [
      'Zero-fetch local URL parser breaking links down into scheme, auth-prefix traps, registrable domain, deceptive subdomains, and query payloads.',
      'Heuristic risk checks flagging lookalike brand keywords, IP-literal hosts, suspicious TLDs, and obfuscated redirects.',
      'Instant human-readable explanation of why a URL looks safe or deceptive.',
    ],
    craftNote:
      'Privacy-respecting by architecture: inspection runs strictly on the link structure itself without pinging the untrusted server.',
    metrics: [
      { value: '0 Requests', label: 'Never visits untrusted destination' },
      { value: 'Instant', label: 'Client-side URL dissection' },
      { value: 'Clear', label: 'Plain-language risk signals' },
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'URL Heuristics', 'Security UX'],
    liveUrl: 'https://second-look-two-sigma.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/second-look',
    visual: 'second-look',
    accentHex: '#e9c46a',
  },
  {
    id: 'use-first',
    index: '11',
    slug: 'use-first',
    title: 'USE-FIRST',
    eyebrow: '~/live · daily utility',
    kind: 'Privacy-First Pantry Tracker',
    year: '2026',
    role: 'Creator & Product Designer',
    scope: 'Local-First Expiry Queue & Zero-Account UX',
    summary:
      'A calm, privacy-first kitchen pantry tracker sorted strictly by use-by urgency so groceries get cooked before they spoil—with zero accounts or cloud lock-in.',
    problem:
      'Most pantry apps drown users in barcode scanning, mandatory sign-ups, and bloated recipe feeds when all you actually need to know at 7 PM is what expires in the next 48 hours.',
    built: [
      'Urgency-sorted pantry queue highlighting items expiring today, within 3 days, and later this month.',
      'Fast single-field item capture with smart category defaults and instant check-off.',
      '100% local browser persistence—works offline with zero login friction.',
    ],
    craftNote:
      'A deliberate exercise in subtraction: removing every feature that gets between opening the fridge and deciding what to cook.',
    metrics: [
      { value: '0 Accounts', label: 'Local-first privacy by design' },
      { value: 'Sorted', label: 'Use-by urgency queue' },
      { value: 'Offline', label: 'Instant browser persistence' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Local Storage UX'],
    liveUrl: 'https://use-first.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/use-first',
    visual: 'use-first',
    accentHex: '#74c69d',
  },
  {
    id: 'pack-index',
    index: '12',
    slug: 'pack-index',
    title: 'PACK-INDEX',
    eyebrow: '~/live · daily utility',
    kind: 'Carry-On Weight Planner',
    year: '2026',
    role: 'Creator & Frontend Engineer',
    scope: 'Weight Budget Meter & Packing Checklist',
    summary:
      'Carry-on packing checklist that tracks planned and packed gram/kilogram weight live against strict airline cabin limits.',
    problem:
      'Airlines enforce tight 7 kg carry-on limits, yet travelers only discover they are overweight at the airport check-in scale.',
    built: [
      'Real-time planned vs. packed weight meter against customizable airline cabin limits.',
      'Category-grouped gear checklist with per-item gram weights and quantity toggles.',
      'Clean mobile-ready layout for ticking items off right next to an open suitcase.',
    ],
    craftNote:
      'Treats weight like a tactile instrument gauge—giving immediate visual feedback the moment a jacket or charger tips you over limit.',
    metrics: [
      { value: '7.0 kg', label: 'Live cabin weight gauge' },
      { value: 'Dual', label: 'Planned vs. packed tracking' },
      { value: 'Mobile', label: 'Fast bedside checklist UX' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'State Persistence'],
    liveUrl: 'https://pack-index-psi.vercel.app',
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/pack-index',
    visual: 'pack-index',
    accentHex: '#94a3b8',
  },
  {
    id: 'ownly',
    index: '13',
    slug: 'ownly-1-0',
    title: 'OWNLY 1.0',
    eyebrow: '~/open-source · python',
    kind: 'Ownership & Warranty Assistant',
    year: '2026',
    role: 'Creator & Python Developer',
    scope: 'Receipt Parsing, Warranty Vault & Return Alerts',
    summary:
      'Privacy-first post-purchase ownership assistant built in Python to organize product warranties, track return windows, and surface upcoming service reminders locally.',
    problem:
      'Invoices, warranty PDFs, and 14-day return cutoffs vanish across email threads and WhatsApp chats right until a device breaks two weeks before coverage ends.',
    built: [
      'Structured local registry storing purchase dates, serial numbers, warranty periods, and return deadlines.',
      'Automated reminder logic surfacing expiring return windows and active warranty coverage.',
      'Privacy-first Python architecture keeping personal receipts under the owner’s control.',
    ],
    craftNote:
      'Built as an open-source foundation for calm personal asset management without handing purchase history to ad-tech trackers.',
    metrics: [
      { value: 'Python', label: 'Local-first backend engine' },
      { value: 'Warranties', label: 'Return & service deadline alerts' },
      { value: 'Private', label: 'Zero third-party tracking' },
    ],
    stack: ['Python', 'Data Modeling', 'Document Parsing', 'Open Source'],
    githubUrl: 'https://github.com/YAALA-RUKNUDDIN/OWNLY-1.0',
    visual: 'ownly',
    accentHex: '#a3b18a',
  },
];
