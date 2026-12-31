export interface DossierItem {
  id?: string;
  spine?: string;
  color: string;
  tag: string;
  title: string;
  desc: string;
  points: string[];
  stack: string[];
  links: { label: string; url: string }[];
}

export const PROJECTS: DossierItem[] = [
  {
    id: 'hce',
    spine: 'HCE ENGINE',
    color: '#10b981',
    tag: 'Clever Studio · AI Systems',
    title: 'Hybrid Creative Engine (HCE)',
    desc: 'End-to-end AI creative engineering platform built from zero to production.',
    points: [
      '<b>5-Stage Pipeline:</b> Design Understanding -> Creative Intelligence -> Generation -> Rendering -> Quality Evaluation.',
      '<b>Resilient Orchestration:</b> Multi-model routing, contextual prompting, intelligent retries, and automated refinement.',
      '<b>Production Infra:</b> Auth, RBAC, rate limiting, BullMQ + Redis async queues, Docker Compose, 17 Jest suites (56 tests).'
    ],
    stack: ['TypeScript', 'BullMQ', 'Redis', 'PostgreSQL', 'Docker', 'Jest'],
    links: [{ label: 'GitHub Profile ↗', url: 'https://github.com/kc-conquers-code11' }],
  },
  {
    id: 'otherwise',
    spine: 'OTHERWISE LEARNING',
    color: '#38bdf8',
    tag: 'Production · 2,500+ Users · 60k+ Runs',
    title: 'Otherwise Learning (Formerly AcadFlow)',
    desc: 'Scaled from a department pilot to college-wide production, powering secure coding exams and isolated SQL labs.',
    points: [
      '<b>Production Scale:</b> 2,500+ students, 100+ faculty, and 60,000+ graded submissions.',
      '<b>Hybrid Secure IDE:</b> Fullscreen enforcement, tab-switch telemetry, anti-paste protection, AI auto-grading & viva verification.',
      '<b>PostgreSQL RLS:</b> Multi-tenant SQL playground enforced at the database layer via Row Level Security.'
    ],
    stack: ['React', 'TypeScript', 'PostgreSQL (RLS)', 'Redis'],
    links: [{ label: 'Open Live App ↗', url: 'https://otherwiselearning.com' }],
  },
  {
    id: 'farmseva',
    spine: 'FARMSEVA',
    color: '#a78bfa',
    tag: 'SIH 2025 Grand Finale Finalist',
    title: 'FarmSeva · Biosecurity Portal',
    desc: 'Digital farm management and disease risk portal engineered for the Ministry of Fisheries, Animal Husbandry & Dairying (Govt. of India).',
    points: [
      '<b>Biosecurity Modeling:</b> Disease risk tracking, early alerts, and decision support for farmers and officials.',
      '<b>Full-Stack Delivery:</b> Auth, workflow automation, and modular data pipelines shipped under national finale constraints.'
    ],
    stack: ['Next.js', 'PostgreSQL', 'n8n'],
    links: [{ label: 'Open Live App ↗', url: 'https://farmsevaindia.vercel.app' }],
  },
  {
    id: 'zener',
    spine: 'ZENER LAB',
    color: '#fbbf24',
    tag: 'Adopted · 550+ Students',
    title: 'Zener Diode Virtual Simulation Lab',
    desc: 'Interactive browser-based electronics lab enabling students to experiment with Zener diode circuits and real-time waveforms.',
    points: [
      '<b>550+ Students:</b> Adopted for virtual circuit experimentation with interactive parameters.',
      '<b>Real-Time Rendering:</b> Live waveform plotting and responsive simulation loop.'
    ],
    stack: ['JavaScript', 'p5.js', 'Chart.js', 'Firebase'],
    links: [{ label: 'Launch Simulator ↗', url: 'https://zenersim.netlify.app' }],
  },
  {
    id: 'educods',
    spine: 'EDUCODS',
    color: '#f472b6',
    tag: 'Department Platform · 360+ Users',
    title: 'Educods · Peer Learning Platform',
    desc: 'Department-level peer learning platform built for fast collaboration, resource sharing, and real-time updates.',
    points: ['<b>360+ Active Users:</b> Real-time synchronization and optimized database read patterns.'],
    stack: ['React', 'Firebase', 'Tailwind CSS'],
    links: [{ label: 'GitHub Profile ↗', url: 'https://github.com/kc-conquers-code11' }],
  },
  {
    id: 'agroseva',
    spine: 'AGROSEVA',
    color: '#34d399',
    tag: 'Winner · Quasar 4.0 National Hackathon',
    title: 'AgroSeva · Smart Irrigation & IoT',
    desc: 'Autonomous smart irrigation and farm intelligence mobile system that won Best UI/UX Track at Quasar 4.0.',
    points: [
      '<b>Hackathon Winner:</b> Best UI/UX Track at Quasar 4.0 National Hackathon.',
      '<b>IoT + Mobile:</b> Real-time field telemetry and automated irrigation triggers.'
    ],
    stack: ['React Native', 'Expo', 'IoT'],
    links: [{ label: 'GitHub Profile ↗', url: 'https://github.com/kc-conquers-code11' }],
  },
  {
    id: 'resources',
    spine: 'CLIENT & RESOURCES',
    color: '#fb923c',
    tag: 'Client Delivery · Systems & Tools',
    title: 'Client Products & Engineering Resources',
    desc: 'Production web apps, performance optimizations, and developer tools delivered for real clients and institutes.',
    points: [
      '<b>AdmitFlow:</b> Admission queue & workflow management system (React/TanStack, PostgreSQL).',
      '<b>TIMEX-CERAMICS & PlaceX:</b> Client web platforms with SSR performance tuning and production deployments.',
      '<b>Notice Pro AI & Algo_Visual:</b> Smart institute notice generator and interactive Dijkstra pathfinding visualizer.'
    ],
    stack: ['Next.js', 'React (TanStack)', 'PostgreSQL', 'Node.js', 'Docker'],
    links: [
      { label: 'Algo_Visual ↗', url: 'https://github.com/kc-conquers-code11/Algo_Visual' },
      { label: 'All Repos ↗', url: 'https://github.com/kc-conquers-code11?tab=repositories' }
    ],
  },
];

export const BOOKS: DossierItem[] = [
  { spine: 'DDIA · DB', color: '#38bdf8', tag: 'Databases & Distributed Systems', title: 'Designing Data-Intensive Applications', desc: 'Core reference for replication, partitioning, consistency models, and storage engine tradeoffs.', points: ['<b>Shelf Category:</b> Databases & Distributed Systems'], stack: ['DDIA · DB', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'SYS DESIGN', color: '#10b981', tag: 'Backend Architecture', title: 'System Design & Async Queues', desc: 'Designing backpressure, idempotent retries, rate limiting, and horizontal scaling for real traffic.', points: ['<b>Shelf Category:</b> Backend Architecture'], stack: ['SYS DESIGN', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'DOCKER & CI', color: '#a78bfa', tag: 'DevOps & Containers', title: 'Containers, Compose & CI/CD', desc: 'Reproducible environments, multi-stage builds, automated test suites, and zero-downtime deploys.', points: ['<b>Shelf Category:</b> DevOps & Containers'], stack: ['DOCKER & CI', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'APPSEC & RLS', color: '#ef4444', tag: 'Cybersecurity', title: 'Network & Database Security', desc: 'RBAC, PostgreSQL Row Level Security (RLS), pentesting fundamentals, and defense-in-depth.', points: ['<b>Shelf Category:</b> Cybersecurity'], stack: ['APPSEC & RLS', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'CLEAN ARCH', color: '#fbbf24', tag: 'Programming Craft', title: 'Clean Architecture & Type Safety', desc: 'Modular boundaries, strict TypeScript/Java contracts, and maintainable domain modeling.', points: ['<b>Shelf Category:</b> Programming Craft'], stack: ['CLEAN ARCH', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'ZERO TO ONE', color: '#f472b6', tag: 'Business & Product', title: 'Zero to One · Product Thinking', desc: 'Building products with defensible distribution and solving real user bottlenecks.', points: ['<b>Shelf Category:</b> Business & Product'], stack: ['ZERO TO ONE', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'ATOMIC HABITS', color: '#fb923c', tag: 'Success & Execution', title: 'Atomic Habits · Compounding', desc: 'Small daily engineering & shipping loops that compound into production-grade execution.', points: ['<b>Shelf Category:</b> Success & Execution'], stack: ['ATOMIC HABITS', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'KUBERNETES', color: '#38bdf8', tag: 'DevOps & Orchestration', title: 'Kubernetes & Cloud Native', desc: 'Pod autoscaling, service meshes, health probes, and resilient container orchestration.', points: ['<b>Shelf Category:</b> DevOps & Orchestration'], stack: ['KUBERNETES', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'PRAGMATIC', color: '#10b981', tag: 'Programming Craft', title: 'The Pragmatic Programmer', desc: 'Orthogonality, tracer bullets, and shipping maintainable software without over-engineering.', points: ['<b>Shelf Category:</b> Programming Craft'], stack: ['PRAGMATIC', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'REWORK', color: '#a78bfa', tag: 'Business & SaaS', title: 'Rework · Lean Product Building', desc: 'Shipping fast, ignoring vanity metrics, and building real value for paying users.', points: ['<b>Shelf Category:</b> Business & SaaS'], stack: ['REWORK', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'SICP', color: '#fbbf24', tag: 'Computer Science', title: 'Structure & Interpretation', desc: 'Abstraction barriers, recursion, and thinking clearly about computation.', points: ['<b>Shelf Category:</b> Computer Science'], stack: ['SICP', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
  { spine: 'LEAN STARTUP', color: '#34d399', tag: 'Success & Product', title: 'The Lean Startup', desc: 'Validated learning loops, rapid iteration, and building what users actually adopt.', points: ['<b>Shelf Category:</b> Success & Product'], stack: ['LEAN STARTUP', 'Reading Shelf'], links: [{ label: 'Close', url: '#close' }] },
];

export const WORKSPACE_INFO: DossierItem = {
  id: 'monitor',
  color: '#10b981',
  tag: 'Krishna Choudhary · Product & Backend Engineer',
  title: 'How I Build',
  desc: 'Turning messy problems into fast, reliable software that holds up with real users.',
  points: [
    '<b>Built for real traffic:</b> Plan for concurrency, edge cases, and data safety from day one.',
    '<b>Product-first backend:</b> Good architecture stays out of the way and just feels fast to the user.',
    '<b>Full ownership:</b> From database schemas and async workers to clean UI, shipping complete products.'
  ],
  stack: ['TypeScript', 'Java', 'Python', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
  links: [
    { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/in/kc-thedev/' },
    { label: 'GitHub ↗', url: 'https://github.com/kc-conquers-code11' }
  ],
};

export const CAPY_INFO: DossierItem = {
  id: 'capy',
  color: '#fb923c',
  tag: 'Workspace Mascot',
  title: 'Capybara on Duty',
  desc: 'Unbothered by production incidents. Keeps the queues calm and the latency low.',
  points: ['<b>Philosophy:</b> Ship clean systems, test your edge cases, stay unbothered.'],
  stack: ['Chill', 'Zero-Panic', 'High-Uptime'],
  links: [{ label: 'Say Hi on LinkedIn ↗', url: 'https://www.linkedin.com/in/kc-thedev/' }],
};

export type ZoneKey = 'center' | 'table' | 'coffee' | 'team' | 'meeting' | 'server';

export const ZONES: Record<ZoneKey, { label: string; color: string; cam: [number, number, number]; target: [number, number, number] }> = {
  center: { label: 'Office Center', color: '#c4a46c', cam: [4.8, 1.9, 6.2], target: [4.8, 1.5, 0.2] },
  table: { label: "Krishna's Workspace", color: '#10b981', cam: [0.3, 3.0, 7.2], target: [0.1, 1.35, -0.35] },
  coffee: { label: 'Coffee & Jamming', color: '#fbbf24', cam: [-8.2, 2.7, 5.4], target: [-9.5, 1.1, 0.1] },
  team: { label: "Krishna's Team", color: '#38bdf8', cam: [9.8, 2.9, 5.8], target: [8.8, 1.35, -0.1] },
  meeting: { label: 'Meeting Room', color: '#a78bfa', cam: [17.0, 2.8, 5.6], target: [16.0, 1.25, 0.1] },
  server: { label: 'Server Room', color: '#ef4444', cam: [24.6, 2.8, 7.4], target: [23.8, 1.5, 1.6] },
};

