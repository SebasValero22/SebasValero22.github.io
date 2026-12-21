/* ==========================================================================
   Structured Portfolio Data — Privacy-Safe Public Showcase
   All proprietary source details, private URLs, credentials, and internal
   endpoints are intentionally omitted.
   ========================================================================== */

export const WORKS = [
  {
    id: 'nyra',
    index: '01',
    disciplineKey: 'ai',
    disciplineLabel: 'AI Works',
    plateCaption: 'PLATE 01 · AI & AUTONOMOUS SYSTEMS',
    plateRight: 'CLOUD + LOCAL',
    visibility: 'Private Repo',
    isLive: false,
    title: 'NYRA',
    subtitle: 'Autonomous Personal AI Assistant & Local Bridge',
    image: './assets/nyra-plate.jpg',
    imageAlt: 'Sculptural matte obsidian monoliths with burnished copper acoustic rings representing NYRA',
    description:
      'A personal 24/7 AI assistant engineered to operate across messaging, voice, vision, and desktop environments. Built around adaptive model routing, proactive scheduling, and an offline-tolerant bridge to a companion local agent on the home workstation.',
    tabs: [
      {
        id: 'routing',
        label: 'Cognitive Routing',
        headline: 'Context-aware multi-model selection',
        copy:
          'Routes quick conversation, deep architectural reasoning, and optical image analysis to the capability tier that matches the task — adapting tone and latency transparently while preserving strict user scoping.',
        note: 'High-level capability overview · Routing heuristics & prompts kept private'
      },
      {
        id: 'ops',
        label: 'Proactive Ops',
        headline: 'Autonomous reminders, briefings & tracking',
        copy:
          'Initiates outbound messages on schedule rather than waiting for prompts: natural-language reminders locked to local time, daily weather and task briefings, focus sessions, habit streaks, and lightweight developer status checks.',
        note: 'Voice notes auto-transcribe & gracefully fall back to text when needed'
      },
      {
        id: 'bridge',
        label: 'Cloud ↔ Local Bridge',
        headline: 'Hybrid cloud orchestration with an offline-queued PC agent',
        copy:
          'Cloud availability stays decoupled from desktop uptime. Commands targeting local file indexing, citation-backed study-vault RAG, or desktop macros execute through a queued bridge — waiting cleanly if the machine is asleep.',
        note: 'Paired with a private local Python workstation daemon'
      }
    ],
    stack: ['Python', 'FastAPI', 'Telegram Bot API', 'Multi-LLM Routing', 'Vector RAG', 'Voice STT / TTS', 'Async Queue', 'Docker'],
    liveUrl: null
  },
  {
    id: 'studyflow',
    index: '02',
    disciplineKey: 'systems',
    disciplineLabel: 'Multi-Platform Systems',
    plateCaption: 'PLATE 02 · MULTI-PLATFORM ECOSYSTEM',
    plateRight: '5 TARGETS',
    visibility: 'Private Repo',
    isLive: false,
    title: 'StudyFlow',
    subtitle: 'Local-First Academic Life OS & Deep Work Engine',
    image: './assets/studyflow-plate.jpg',
    imageAlt: 'Interlocking matte obsidian and anodized slate geometric slabs with inlaid copper channels representing StudyFlow',
    description:
      'A full-stack productivity ecosystem designed around deep-work mechanics, offline reliability, and zero vendor lock-in. Unifies tasks, focus timers, Markdown notes, and grade analytics across five coordinated targets backed by one stateless sync core.',
    tabs: [
      {
        id: 'core',
        label: 'REST Core',
        headline: 'Stateless multi-user sync API with conflict surfacing',
        copy:
          'Enforces strict per-user data scoping with stateless token authentication, versioned relational migrations, and delta synchronization cursors. When cloud updates collide with unsaved local edits, conflicts surface side-by-side instead of failing silently.',
        note: 'Containerized backend service with automated test suite'
      },
      {
        id: 'desktop',
        label: 'Windows Desktop',
        headline: 'Local-first JavaFX client with global capture & tray residency',
        copy:
          'Runs offline against a local SQLite store with a windowless launcher and minimal-footprint system tray mode. Features a system-wide quick-capture overlay, procedural timer chimes, and a pure Markdown vault on disk.',
        note: 'Zero lock-in — notes stay plain .md files readable in any editor'
      },
      {
        id: 'linux',
        label: 'Linux / Rust',
        headline: 'Native headless daemon, CLI & status-bar stream',
        copy:
          'A dedicated Rust client built for tiling window managers. Separates background timer state into a headless service with a fast CLI, Unix-socket IPC, modal quick capture, and live JSON status output for Waybar and Hyprland workflows.',
        note: 'Packaged with systemd unit support and Arch build recipe'
      },
      {
        id: 'web',
        label: 'Web PWA',
        headline: 'Installable Angular workspace with focus analytics',
        copy:
          'Delivers a 7-day drag-and-drop task board, Animedoro and Pomodoro timing presets, exam countdowns, weighted grade calculation, and a 52-week focus activity heatmap with CSV export.',
        note: 'Responsive standalone components with offline cache layer'
      },
      {
        id: 'android',
        label: 'Android',
        headline: 'Native Java mobile companion for between-lecture review',
        copy:
          'Pairs a local SQLite cache with authenticated bearer networking, paginated lists, push notifications, and native speech capture so deadlines and focus logs stay accessible on the move.',
        note: 'Built natively with Android Studio & Java 21'
      }
    ],
    stack: ['Java 21', 'Spring Boot', 'Rust', 'TypeScript', 'Angular', 'JavaFX', 'Android', 'SQLite / MySQL'],
    liveUrl: null
  },
  {
    id: 'medusa',
    index: '03',
    disciplineKey: 'web',
    disciplineLabel: "Web I've Made",
    plateCaption: 'PLATE 03 · PRODUCTION WEB COMMERCE',
    plateRight: 'LIVE STOREFRONT',
    visibility: 'Live · Private Source',
    isLive: true,
    title: 'Medusa',
    subtitle: 'Bespoke Jewelry & Horology E-Commerce Platform',
    image: './assets/medusa-plate.jpg',
    imageAlt: 'Minimalist dark watch bezel and brushed bronze-copper geometric ring on obsidian slate representing Medusa',
    description:
      'A full-stack luxury storefront and operations platform engineered end-to-end for the Colombian market. Combines refined editorial presentation with atomic inventory handling, custom design quoting, encrypted customer privacy, and role-protected back-office tooling.',
    tabs: [
      {
        id: 'storefront',
        label: 'Storefront',
        headline: 'Editorial catalog crafted for light & dark luxury presentation',
        copy:
          'Database-backed product architecture spanning collections, category navigation, live search, wishlists, reviews, and guest order tracking — paired with structured product schema, Open Graph metadata, and dynamic sitemaps.',
        note: 'Public storefront live on Vercel'
      },
      {
        id: 'commerce',
        label: 'Commerce & Quotes',
        headline: 'Server-validated checkout & 4-step bespoke quoting funnel',
        copy:
          'Computes live zone-based shipping quotes, validates stock and pricing server-side with atomic reservations, coordinates WhatsApp-assisted checkout flows, and persists custom jewelry requests directly to an operational review queue.',
        note: 'Payment gateway, email alerts & scheduled digests pre-wired'
      },
      {
        id: 'operations',
        label: 'Operations Suite',
        headline: 'Unified back-office catalog, pricing & workshop management',
        copy:
          'Role-gated management suite covering catalog and media uploads, order status lifecycles, repair bookings, review moderation, live storefront settings, and a material/gemstone valuation calculator.',
        note: 'Configurable pricing engine adapts to metal reference rates'
      },
      {
        id: 'security',
        label: 'Security Posture',
        headline: 'Encrypted PII at rest & defense-in-depth server guards',
        copy:
          'Customer personal details are encrypted at rest with authenticated symmetric encryption and blind lookup hashes. Passwords use memory-hard hashing, sessions rely on signed HTTP-only cookies, and automated security tests verify boundaries.',
        note: 'Private source code · Server-side role checks on every mutation'
      }
    ],
    stack: ['Next.js', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'Framer Motion', 'AES-256-GCM', 'Vercel'],
    liveUrl: 'https://medusa-medusa10.vercel.app'
  }
];

export const ARCHITECTURES = {
  nyra: {
    id: 'nyra',
    label: '01 NYRA — Hybrid AI',
    caption: 'Conceptual runtime topology · Cloud orchestration paired with local PC bridge',
    footerNote: 'Designed for graceful degradation: cloud chat remains online even when the home workstation sleeps.',
    nodes: [
      {
        id: 'interface',
        layer: 'Layer 01 · Entry',
        title: 'Multi-Modal Interface',
        sub: 'Telegram · Voice · Vision',
        x: 16,
        y: 50,
        role:
          'Single conversational surface handling text commands, voice notes, images, and proactive outbound messages with adaptive reply formats (text, audio, or hybrid).',
        tech: ['Messaging Bot API', 'Speech-to-Text', 'Vision Input', 'Voice Synthesis'],
        traceNote: 'User sends a text, voice note, or image. Input is normalized and scoped before entering the cognitive layer.'
      },
      {
        id: 'router',
        layer: 'Layer 02 · Brain',
        title: 'Cognitive Router',
        sub: 'Python · Multi-LLM',
        x: 47,
        y: 34,
        role:
          'Selects the appropriate reasoning tier dynamically — low-latency responses for quick chats, deeper analytical models for architecture/code, and optical processing for imagery.',
        tech: ['Python', 'FastAPI', 'Adaptive Model Tiers', 'Guardrails'],
        traceNote: 'The router inspects intent and modality, choosing fast reflex, deep architect, or optical analysis.'
      },
      {
        id: 'routines',
        layer: 'Layer 03 · Ops',
        title: 'Proactive Ops Engine',
        sub: 'Scheduler · Integrations',
        x: 47,
        y: 74,
        role:
          'Runs background loops for timezone-locked reminders, morning weather and task briefings, focus timers, habit streaks, and read-only status integrations.',
        tech: ['Async Loop', 'Timezone Engine', 'External REST APIs', 'Workspace Sync'],
        traceNote: 'Scheduled jobs and life-tracking routines fire autonomously, initiating outbound notifications on trigger.'
      },
      {
        id: 'memory',
        layer: 'Layer 03 · Context',
        title: 'Context & RAG Memory',
        sub: 'Vector Retrieval · Profile',
        x: 79,
        y: 26,
        role:
          'Builds persistent context over time — combining conversation recall, evolving preference profiling, and citation-backed retrieval across personal study material.',
        tech: ['Hybrid Retrieval', 'Citations', 'Short-Term Window', 'User Profile'],
        traceNote: 'Relevant memory fragments and cited study passages are retrieved to ground the assistant response.'
      },
      {
        id: 'bridge',
        layer: 'Layer 04 · Local',
        title: 'Lyra Local PC Bridge',
        sub: 'Offline Queue · Local Daemon',
        x: 80,
        y: 70,
        role:
          'Secure asynchronous bridge between cloud and workstation. Routes local file indexing, private RAG queries, and desktop app macros through a resilient queue.',
        tech: ['Workstation Daemon', 'Offline Queue', 'Local LLM Option', 'Heartbeat'],
        traceNote: 'When local execution is requested, jobs enqueue for the home workstation daemon and return once ready.'
      }
    ],
    edges: [
      { from: 'interface', to: 'router' },
      { from: 'interface', to: 'routines' },
      { from: 'router', to: 'routines' },
      { from: 'router', to: 'memory' },
      { from: 'router', to: 'bridge' },
      { from: 'memory', to: 'bridge' }
    ],
    traceOrder: ['interface', 'router', 'memory', 'bridge', 'routines']
  },

  studyflow: {
    id: 'studyflow',
    label: '02 StudyFlow — 5-Platform OS',
    caption: 'Local-first multi-platform topology · Stateless sync core uniting desktop, Linux, web & mobile',
    footerNote: 'Every client maintains local responsiveness first, then reconciles delta changes cleanly against the central API.',
    nodes: [
      {
        id: 'desktop',
        layer: 'Client · Windows',
        title: 'Windows Desktop',
        sub: 'JavaFX 21 · SQLite',
        x: 16,
        y: 24,
        role:
          'Offline-capable desktop client with local SQLite persistence, windowless tray residency, global quick-capture shortcut, procedural audio chimes, and a pure Markdown vault.',
        tech: ['JavaFX 21', 'SQLite', 'Global Hotkey', 'Markdown Vault'],
        traceNote: 'A task or focus session is captured instantaneously on desktop and persisted locally before any network call.'
      },
      {
        id: 'linux',
        layer: 'Client · Linux',
        title: 'Linux / Omarchy Client',
        sub: 'Rust · systemd · Waybar',
        x: 16,
        y: 76,
        role:
          'Native headless daemon communicating over local IPC sockets, paired with a terminal CLI, modal quick capture, and live status streaming for Waybar and Hyprland setups.',
        tech: ['Rust', 'Unix Sockets', 'CLI', 'Waybar / Hyprland'],
        traceNote: 'The headless Linux daemon updates local timer state and streams live JSON status directly to the desktop bar.'
      },
      {
        id: 'core',
        layer: 'Core · Backend',
        title: 'REST Sync Core',
        sub: 'Java 21 · Spring Boot · JWT',
        x: 50,
        y: 50,
        role:
          'Stateless multi-user backend handling authentication, strict per-user authorization, delta synchronization cursors, conflict surfacing, pagination, and reminder scheduling.',
        tech: ['Java 21', 'Spring Boot', 'JWT / OAuth2', 'Docker'],
        traceNote: 'Local changes push as delta batches to the stateless REST API, which validates ownership and checks version conflicts.'
      },
      {
        id: 'storage',
        layer: 'Layer · Data',
        title: 'Persistence & BYOC',
        sub: 'MySQL · Flyway · User Cloud',
        x: 84,
        y: 50,
        role:
          'Versioned relational storage backed by ordered schema migrations, paired with a bring-your-own-cloud pattern for user-owned file attachments and zero lock-in.',
        tech: ['MySQL 8', 'Flyway Migrations', 'SSL Transport', 'User Cloud Storage'],
        traceNote: 'Validated state commits transactionally with schema integrity while user files stay in personal cloud storage.'
      },
      {
        id: 'web',
        layer: 'Client · Web',
        title: 'Web PWA',
        sub: 'Angular · Offline Cache',
        x: 50,
        y: 16,
        role:
          'Installable browser workspace featuring a 7-day drag-and-drop board, Animedoro and Pomodoro timers, grade calculator, and a 52-week focus activity heatmap.',
        tech: ['Angular', 'TypeScript', 'SCSS', 'Service Cache'],
        traceNote: 'The installable PWA pulls the latest cursor updates to refresh the Kanban board and 52-week heatmap.'
      },
      {
        id: 'android',
        layer: 'Client · Mobile',
        title: 'Native Android',
        sub: 'Java · SQLite · Push',
        x: 50,
        y: 84,
        role:
          'Native mobile companion providing offline local caching, authenticated network sync, infinite-scroll task feeds, speech-to-text capture, and deadline notifications.',
        tech: ['Native Java', 'SQLite Cache', 'Bearer Auth', 'Push Alerts'],
        traceNote: 'Mobile receives synced deltas and deadline notifications seamlessly when switching away from the desk.'
      }
    ],
    edges: [
      { from: 'desktop', to: 'core' },
      { from: 'linux', to: 'core' },
      { from: 'web', to: 'core' },
      { from: 'android', to: 'core' },
      { from: 'core', to: 'storage' },
      { from: 'storage', to: 'web' }
    ],
    traceOrder: ['desktop', 'core', 'storage', 'web', 'linux', 'android']
  },

  medusa: {
    id: 'medusa',
    label: '03 Medusa — Commerce Platform',
    caption: 'Production web commerce architecture · Public storefront isolated behind verified server guards',
    footerNote: 'Sensitive customer PII is encrypted at rest; mutations verify roles and pricing server-side.',
    nodes: [
      {
        id: 'storefront',
        layer: 'Layer 01 · Public Web',
        title: 'Luxury Storefront',
        sub: 'Next.js · React 19 · Motion',
        x: 16,
        y: 50,
        role:
          'Editorial storefront serving database-backed collections, product galleries, live search, dark/light luxury themes, structured SEO metadata, and guest order tracking.',
        tech: ['Next.js App Router', 'React 19', 'Framer Motion', 'Structured SEO'],
        traceNote: 'Customer browses curated collections, filters pieces, and views rich product galleries with fast SSR delivery.'
      },
      {
        id: 'commerce',
        layer: 'Layer 02 · Domain',
        title: 'Commerce & Quote Engine',
        sub: 'TypeScript · Server Actions',
        x: 47,
        y: 28,
        role:
          'Handles persistent carts, shipping-zone quotes, server-validated checkout with atomic stock reservation, loyalty tiers, and the 4-step bespoke custom design funnel.',
        tech: ['TypeScript', 'Server Actions', 'Atomic Inventory', 'Quote Workflow'],
        traceNote: 'Cart checkout or custom quote submission validates live prices and stock atomically on the server.'
      },
      {
        id: 'security',
        layer: 'Layer 03 · Boundary',
        title: 'Auth & Privacy Boundary',
        sub: 'Signed Sessions · AES-256-GCM',
        x: 47,
        y: 72,
        role:
          'Protects customer records and privileged mutations with memory-hard password hashing, signed HTTP-only sessions, rate limiting, role verification, and encrypted PII storage.',
        tech: ['AES-256-GCM', 'Lookup Hashes', 'HTTP-Only Cookies', 'Security Tests'],
        traceNote: 'Every protected read or write passes role checks, rate guards, and field-level PII encryption before persistence.'
      },
      {
        id: 'data',
        layer: 'Layer 04 · Storage',
        title: 'Relational Persistence',
        sub: 'Prisma · PostgreSQL',
        x: 80,
        y: 50,
        role:
          'Transactional relational layer backing catalog variants, orders, custom quotes, repair queues, shipping rules, reviews, and live storefront configuration.',
        tech: ['PostgreSQL', 'Prisma ORM', 'Transactional Writes', 'Static Fallback'],
        traceNote: 'Orders, reservations, and encrypted customer records commit transactionally inside PostgreSQL.'
      },
      {
        id: 'admin',
        layer: 'Layer 02 · Internal',
        title: 'Operations Suite',
        sub: 'Protected Console',
        x: 80,
        y: 16,
        role:
          'Internal management workspace for inventory and media, order status progression, review moderation, workshop repair queues, and gemstone/metal valuation pricing.',
        tech: ['Role-Gated UI', 'Media Pipeline', 'Valuation Engine', 'Live Settings'],
        traceNote: 'Operators review incoming orders and custom quotes, update live settings, and compute material valuations.'
      }
    ],
    edges: [
      { from: 'storefront', to: 'commerce' },
      { from: 'storefront', to: 'security' },
      { from: 'commerce', to: 'security' },
      { from: 'commerce', to: 'data' },
      { from: 'security', to: 'data' },
      { from: 'admin', to: 'data' },
      { from: 'admin', to: 'commerce' }
    ],
    traceOrder: ['storefront', 'commerce', 'security', 'data', 'admin']
  }
};

export const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Backend & Systems',
    copy:
      'Stateless REST APIs, typed Python orchestration, background Linux daemons, and disciplined database migrations built for reliability rather than demo-day shortcuts.',
    tags: ['Java 21', 'Spring Boot', 'Python', 'FastAPI', 'Rust', 'JWT / OAuth2', 'Flyway', 'Docker']
  },
  {
    num: '02',
    title: 'Web & Multi-Platform',
    copy:
      'End-to-end interfaces across browser storefronts, installable PWAs, native desktop utilities, and Android — sharing coherent data contracts and responsive craft.',
    tags: ['TypeScript', 'Next.js', 'React 19', 'Angular', 'JavaFX', 'Android', 'HTML / CSS / SCSS']
  },
  {
    num: '03',
    title: 'AI & Local-First',
    copy:
      'Practical AI architecture that pairs cloud intelligence with local privacy: adaptive model routing, citation-backed RAG, voice interfaces, and offline-first sync queues.',
    tags: ['Multi-LLM Routing', 'Vector RAG', 'Voice STT / TTS', 'Offline SQLite', 'Cloud ↔ Local Bridge']
  },
  {
    num: '04',
    title: 'Data, Cloud & Linux',
    copy:
      'Production deployment, encrypted customer data boundaries, relational integrity, and native Linux tooling tuned for tiling window managers and low overhead.',
    tags: ['PostgreSQL', 'MySQL', 'Prisma', 'SQLite', 'AWS (EC2 · RDS · VPC · S3)', 'Linux · Hyprland · systemd']
  }
];

export const TRAJECTORY = [
  {
    stage: '01 · Foundation',
    title: 'Engineering Discipline',
    desc: 'Rooted in Multiplatform (DAM) and Web Applications (DAW) training at IES Camp de Morvedre — treating architecture, security, and maintainability as core habits.'
  },
  {
    stage: '02 · Multi-Platform Scale',
    title: 'StudyFlow Ecosystem',
    desc: 'Evolved from a single-client coursework tool into a five-target local-first workspace spanning Windows, native Rust on Linux, Web PWA, Android, and a stateless Java API.'
  },
  {
    stage: '03 · Production Web',
    title: 'Medusa Commerce',
    desc: 'Shipped a full-stack luxury storefront live to production with atomic inventory reservation, custom design quoting, encrypted customer PII, and back-office operations.'
  },
  {
    stage: '04 · Autonomous Systems',
    title: 'NYRA + Local Bridge',
    desc: 'Operating a 24/7 personal AI assistant combining multi-model routing, proactive scheduling, and an offline-queued bridge to a private workstation agent.'
  }
];
