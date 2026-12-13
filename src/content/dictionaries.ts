import type { Locale } from './site';

export type BadgeType = 'accelerated' | 'enhanced' | 'performance';

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
}

interface ProjectBase {
  slug: string;
  tech: string[];
  flagship?: boolean;
  isPrivate?: boolean;
  badge?: BadgeType;
  images?: ProjectImage[];
  // Public URL of the live project, shown as a "Visit site" link.
  url?: string;
  // The URL opens a sign-in screen, so the link says so instead of promising a public site.
  urlRequiresLogin?: boolean;
}

interface ProjectText {
  title: string;
  summary: string;
  metric?: string;
  // What I built — the bullet list previously shown in the modal.
  details: string[];
  // Case-study sections. Leave empty until there is real, verifiable content;
  // empty sections are not rendered.
  challenge?: string;
  architecture?: string[];
  decisions?: string[];
  results?: string[];
}

export type Project = ProjectBase & ProjectText;

const projectBase: ProjectBase[] = [
  {
    slug: 'adventist-church-guatemala',
    tech: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MariaDB', 'NextAuth', 'TipTap', 'Leaflet', 'Live audio streaming'],
    flagship: true,
    url: 'https://adventistas.org.gt/',
    images: [
      { src: '/projects/adventistas-1.jpg', width: 1600, height: 1200, alt: { en: 'Home page of the Adventist Church in Guatemala with the live radio player', es: 'Portada de la Iglesia Adventista en Guatemala con el reproductor de radio en vivo' } },
      { src: '/projects/adventistas-2.jpg', width: 1600, height: 1200, alt: { en: 'Church finder, prayer requests and resources section', es: 'Sección de buscador de iglesias, peticiones de oración y recursos' } },
    ],
  },
  {
    slug: 'manyconnect-lead-routing',
    tech: ['Next.js', 'TypeScript', 'Supabase (Postgres)', 'Vercel Cron', 'ManyChat API', 'Meta Ads API', 'MCP', 'OAuth'],
    flagship: true,
    badge: 'enhanced',
    url: 'https://manyconnect.aumenta.do',
    urlRequiresLogin: true,
  },
  {
    slug: 'leadquality-whatsapp-platform',
    tech: ['Next.js 16', 'Fastify', 'PostgreSQL', 'Zod', 'WhatsApp Cloud API', 'Groq · Claude · OpenAI · Gemini', 'n8n', 'React Flow', 'React Native (Expo)', 'Docker'],
    flagship: true,
    badge: 'enhanced',
    url: 'https://leadquality.ai',
    images: [
      { src: '/projects/leadquality-1.jpg', width: 1600, height: 1200, alt: { en: 'LeadQuality home page: one WhatsApp inbox answered with AI', es: 'Portada de LeadQuality: una bandeja de WhatsApp atendida con IA' } },
      { src: '/projects/leadquality-2.jpg', width: 1600, height: 1200, alt: { en: 'LeadQuality section for businesses that sell over WhatsApp', es: 'Sección de LeadQuality para negocios que venden por WhatsApp' } },
    ],
  },
  {
    slug: 'shopify-fel-ecommerce',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Shopify API', 'FEL API'],
    flagship: true,
    isPrivate: true,
    badge: 'accelerated',
  },
  {
    slug: 'cinema-ticketing-platform',
    tech: ['PHP', 'JavaScript', 'QR Integration', 'Payment APIs'],
    flagship: true,
    badge: 'performance',
    url: 'https://albacinema.com.gt/',
    images: [
      { src: '/projects/albacinema-1.jpg', width: 1600, height: 1200, alt: { en: 'AlbaCinema now-showing billboard', es: 'Cartelera de AlbaCinema' } },
    ],
  },
  {
    slug: 'sap-quotation-platform',
    tech: ['PHP', 'JavaScript', 'SAP Business One API', 'PDF Generation'],
    badge: 'accelerated',
    images: [
      {
        src: '/Multi_dash.png',
        width: 1371,
        height: 778,
        alt: { en: 'Quotation platform dashboard', es: 'Panel de la plataforma de cotizaciones' },
      },
      {
        src: '/multi_coti.png',
        width: 1453,
        height: 766,
        alt: { en: 'Quotation editor connected to SAP Business One', es: 'Editor de cotizaciones conectado a SAP Business One' },
      },
    ],
  },
  {
    slug: 'luzea-real-estate-landing',
    images: [
      { src: '/projects/luzea-1.jpg', width: 1600, height: 1200, alt: { en: 'Luzea landing page hero', es: 'Portada de la landing de Luzea' } },
      { src: '/projects/luzea-2.jpg', width: 1600, height: 1200, alt: { en: 'House vs. apartment comparison table on the Luzea landing', es: 'Tabla comparativa casa vs. apartamento en la landing de Luzea' } },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Motion', 'schema.org', 'Google Tag Manager', 'Webhooks'],
    url: 'https://proyectos.luzeaapartamentos.gt/',
  },
  {
    slug: 'aire-libre-firearms-catalog',
    tech: ['Next.js', 'Payload CMS', 'Claude API', 'WhatsApp AI chatbot', 'CRM API integration', 'Vercel', 'schema.org'],
    flagship: true,
    badge: 'enhanced',
    url: 'https://airelibregt.com/',
    images: [
      { src: '/projects/airelibre-1.jpg', width: 1600, height: 1200, alt: { en: 'Aire Libre home page with search by brand, caliber or model', es: 'Portada de Aire Libre con búsqueda por marca, calibre o modelo' } },
      { src: '/projects/airelibre-2.jpg', width: 1600, height: 1200, alt: { en: 'Shopping profiles and official brands on Aire Libre', es: 'Perfiles de compra y marcas oficiales en Aire Libre' } },
    ],
  },
  {
    slug: 'aumenta-tasks-telegram-bot',
    tech: ['PHP', 'Telegram Bot API', 'Webhooks', 'Cron', 'CSV import', 'Socket.IO'],
  },
  {
    slug: 'corporate-email-signatures',
    tech: ['JavaScript', 'PHP', 'Azure', 'REST API'],
    badge: 'enhanced',
  },
  {
    slug: 'workspace-booking-suite',
    tech: ['React', 'TypeScript', 'JavaScript'],
  },
  {
    slug: 'ai-assisted-portfolio',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'AI SDK', 'Groq', 'Claude Code'],
    badge: 'accelerated',
  },
];

const projectText: Record<Locale, Record<string, ProjectText>> = {
  en: {
    'adventist-church-guatemala': {
      title: 'Seventh-day Adventist Church in Guatemala — National Platform',
      summary: "Official site of the Seventh-day Adventist Church in Guatemala (Guatemalan Union, Inter-American Division), built to the church's worldwide brand guidelines. A custom CMS, live radio streaming, and a national access network that mirrors the church's structure from country down to each local congregation.",
      metric: 'Live at adventistas.org.gt',
      challenge: "The church needed one official platform for the whole country that follows the worldwide Adventist identity to the letter, lets each level of the organization manage only its own content, and stays simple for volunteers with no technical background.",
      details: [
        "Public site built to the worldwide Adventist brand guidelines: official logo and symbol, brand color accents, and the identity's signature seventh column on every public page",
        'Custom CMS with a rich-text editor for news, official announcements with read tracking, notifications, image galleries, pastors, churches, clubs, and events',
        'Live radio player for Unión Radio GT and Orión Stereo that keeps playing while visitors navigate and remembers station, volume, and pause preferences',
        'Church finder with an interactive map, worship schedules, and pastor profiles for every congregation',
        'Prayer requests with optional pastoral visits, routed to the district responsible for each request',
        'Online sign-up for youth clubs (Pathfinders) and church secretariat tools: board, votes, and attendance records',
      ],
      architecture: [
        'National hierarchy in the data model: country → associations → districts → pastors → churches, with clubs, Growth Groups, and secretariat records under each church',
        'Access network with five roles (super admin, general admin, district admin, club admin, church secretary), each scoped to the entities it is assigned to',
        'Next.js App Router with Prisma on MariaDB; admin area and APIs protected by NextAuth v5 with JWT in httpOnly cookies',
      ],
      decisions: [
        'No public login button: staff sign in from a private URL, with bcrypt-hashed passwords and IP lockout after five failed attempts',
        'Admin screens use their own full-width layout, while every public page keeps the brand-mandated seventh column',
        "The seventh column's palette follows the visitor's time of day (dawn, day, dusk, night) to keep the identity alive without breaking the guidelines",
        'Production builds run locally and are shipped to the Node.js host behind an Apache proxy, avoiding the shared host’s build limits',
      ],
    },
    'manyconnect-lead-routing': {
      title: 'ManyConnect — Lead Routing for WhatsApp Sales Teams',
      summary: "Built for Aumenta (professional services contract). Multi-tenant platform that assigns every WhatsApp lead coming from ManyChat to the right sales advisor in seconds, reassigns it if nobody replies in 5 minutes, and gives each brand dashboards on how its team responds and sells.",
      metric: 'Unattended leads reassigned after 5 minutes',
      challenge: 'Brands running ads to WhatsApp were losing leads: chats sat unanswered, advisors were picked by hand, and nobody could see which campaigns or advisors actually closed sales.',
      details: [
        'Round-robin assignment by department and branch, with fallback pools when a department has nobody available',
        'Automatic reassignment when an advisor does not respond within 5 minutes, plus a queue that releases leads when business hours start',
        'Advisors set themselves available from WhatsApp; the system tracks lead stages and flags stuck leads on a Kanban board',
        'Analytics dashboards for paid vs. organic leads, advisor response times, and lead models, with Excel exports',
        'Hourly Meta Ads sync to tie leads back to the campaigns that generated them',
        'MCP connector for claude.ai with OAuth sign-in, read-only tools, and audited actions, so managers can query and operate the system from Claude',
      ],
      architecture: [
        'Next.js App Router API on Vercel with Supabase Postgres; a database function performs the round-robin pick atomically',
        'Multi-tenant: every operational table carries tenant_id, and outbound ManyChat calls use each brand’s own credentials',
        'Vercel Cron jobs every few minutes for reassignment, auditing, and stuck-lead recovery, plus daily digests',
      ],
      decisions: [
        'Cron reassignments send only ids and re-confirm the advisor before firing, after fixing a race condition that misattributed organic leads',
        'Demo tenants with fictitious brands and a simulated inbox, so the sales team can present the product without exposing client data',
      ],
    },
    'leadquality-whatsapp-platform': {
      title: 'LeadQuality — Multi-Tenant WhatsApp Customer Service Platform with AI',
      summary: "Built for Aumenta (professional services contract); in production with Aumenta's clients. A SaaS (formerly Morpheus) where an AI assistant answers customers on WhatsApp instantly, hands them to the right advisor, and shows the business in real time who is waiting, how fast the team replies, and which conversations end in a sale. It grew out of ChatCenter, its alpha version (an in-house WhatsApp inbox with an AI bot), and absorbs ManyConnect’s lead routing, removing the dependency on ManyChat.",
      metric: 'Each business picks Groq, Claude, OpenAI, or Gemini',
      details: [
        'Own WhatsApp channel on the Meta Cloud API: inbound and outbound messages, attachments, approved templates, and bulk sends from Excel',
        'Real-time shared inbox with assignment, notes, tags, quick replies, and chat states (pending, attended, closed, sold, lost with reason)',
        'Visual flow builder: keyword, ad, and button triggers, questions that save data, conditions, live testing on your own WhatsApp, and drop-off metrics per step',
        'AI assistant that answers by intent and routes to areas such as Sales or HR; each business uses the platform’s AI or its own key, with token usage tracked per business',
        'Business hours, percentage-based automatic distribution, and backup advisors per area',
        'Reports with period comparison and Excel export',
        'React Native (Expo) mobile app, in development, that I am building with AI assistance: chat inbox, conversation, contact sheet, team availability, and dashboards, with real-time updates over SSE, tokens in secure storage with rotating refresh, and Jest tests',
      ],
      architecture: [
        'Monorepo: Fastify API with OpenAPI docs, Next.js 16 web app, and a shared package with roles, Zod schemas, and a typed HTTP client used by web and the upcoming mobile app',
        'Every business resource lives under /v1/tenants/:tenantId and is filtered by tenant_id in SQL; row-level security is enabled on every table',
        'Real-time updates over Server-Sent Events that carry only ids, so clients re-fetch with their own permissions',
        'Plain SQL migrations applied on startup; deployed with Docker Compose on a VPS, with n8n as an optional automation backend',
        'Flow engine runs before the AI assistant: published flow versions are immutable, so a conversation in progress finishes on the version it started with',
        'One adapter per LLM provider (Groq, Anthropic, OpenAI, Google) with its official SDK and the same structured response, with token usage recorded per call',
      ],
      decisions: [
        'API contract first: Zod schema, then route, then client method — the UI never calls fetch by hand',
        'Permissions defined once and checked the same way in the API and the UI, with per-person exceptions on top of roles',
        'Chats handled by the bot stay out of advisors’ queues until they are handed to a person, so the team only sees conversations that need a human',
      ],
    },
    'luzea-real-estate-landing': {
      title: 'Luzea Apartments — Real Estate Landing Page',
      summary: 'Built for Aumenta (professional services contract). Sales landing page for an apartment complex in San José Pinula, Guatemala, built from the Figma design in about a week, with SEO structured data, analytics, and lead capture wired to the sales team’s automations.',
      metric: 'Built from the Figma design in about a week',
      details: [
        'Pixel-faithful build of the Figma design, responsive down to small phones, with motion on key sections',
        'Content blocks that help buyers decide: house vs. apartment comparison, FAQ, unit models, and amenities',
        '"Schedule a visit" modal that carries the apartment model the visitor was looking at, plus a budget-qualifying lead form',
        'Leads sent by webhook to the sales team’s automation workflows',
        'schema.org ApartmentComplex and FAQPage data, Open Graph image, sitemap, and Google Tag Manager for campaign tracking',
      ],
    },
    'aire-libre-firearms-catalog': {
      title: 'Aire Libre — Sales Ecosystem for a Formal Firearms Retailer',
      summary: 'Built for Aumenta (professional services contract). Aire Libre, a formal firearms retailer in Guatemala with 8 physical stores, went from a website with no dynamic data to a sales ecosystem: a catalog managed in Payload CMS, a WhatsApp chatbot powered by Claude, a CRM connected over API, and an ad manager for the banners on the site. The purchase and the DIGECAM legal process are completed in store.',
      metric: '5 firearms sold through the Claude-powered WhatsApp bot in the first 2 weeks — with no paid ads',
      challenge: 'The store had a website with no dynamic data: products could not be updated without a developer, and visitors had no direct way to turn interest into a sale. The goal was a site the team could run on its own and that would hand every interested customer to sales.',
      details: [
        'Catalog of 150+ product pages across 7 categories, with search by brand, caliber, or model',
        'Payload CMS admin where the team manages products, categories, promotions, and site content',
        'API connection to the client’s CRM, so leads from the site reach the sales team',
        'AI chatbot on WhatsApp, connected to Claude, that takes the quote requests coming from every product and section instead of an online checkout — matching how regulated sales work in Guatemala',
        'Ad manager for the promotional banners and pop-ups shown on the site',
        'Store locator for the 8 branches, a DIGECAM compliance page, and the Aire Libre Club page',
        'Product structured data (schema.org) and an XML sitemap for search engines',
      ],
      results: [
        'From a website with no dynamic data to a sales ecosystem: catalog, AI chatbot, CRM, and ad manager working together',
        '5 firearms sold from the website through the Claude-powered WhatsApp bot in the first 2 weeks, without paid advertising',
      ],
    },
    'aumenta-tasks-telegram-bot': {
      title: 'Aumenta Tasks — Telegram Bot for Team Task Management',
      summary: 'Contribution to Aumenta’s internal task platform (PHP), built by a small team. I built the Telegram bot that lets the team receive, create, update, and close tasks from Telegram without opening the web app, and supported the real-time chat over Socket.IO.',
      metric: 'Tasks managed end to end from Telegram',
      details: [
        'Telegram webhook with account linking and an inline-button menu',
        'Guided task creation with client and project search, limited by role to the CTO and coordinators',
        'Notifications to assignees and approvers; people log progress or reject a task with a reason by replying to the bot',
        'Daily reminders from a scheduled job, and a /tareas command with each person’s pending work',
        'Bulk task upload by replying to the bot with a CSV, validated before inserting',
        'Supported the team on the real-time chat built with Socket.IO',
      ],
    },
    'shopify-fel-ecommerce': {
      title: 'Shopify E-Commerce Platform with FEL Invoicing & Shipping Automation',
      summary: 'Custom Shopify platform with FEL electronic invoicing (Guatemala SAT), multi-carrier shipping automation, and admin dashboard. Reduced order processing time by 70%.',
      metric: '70% faster order processing',
      details: [
        'FEL electronic invoicing integration with Guatemala SAT directly from Shopify',
        'Multi-carrier shipping automation (Guatex, DHL, local pickup) with zero manual steps',
        'Admin dashboard with real-time inventory, order management, and reporting',
        '70% reduction in order processing time through automated workflows',
        'Built with Claude Code: full system shipped in weeks, not months',
      ],
    },
    'cinema-ticketing-platform': {
      title: 'AlbaCinema — High-Traffic Cinema Booking & Ticketing Platform',
      summary: 'National cinema chain booking platform with multi-provider payment reconciliation. QR ticketing system, advanced schedule filters, and production payment error resolution.',
      metric: 'Hundreds of daily transactions',
      details: [
        'High-traffic platform: simultaneous screenings with hundreds of daily transactions',
        'QR ticketing system with real-time in-venue validation',
        'Payment reconciliation across multiple providers (Visa, Mastercard, cash)',
        'Advanced seat selection filters by zone, accessibility, and price',
        'Production payment connection error resolution with zero downtime',
      ],
    },
    'sap-quotation-platform': {
      title: 'SAP Business One Quotation Platform',
      summary: 'Real-time SAP Business One integration: live product catalog, pricing, and customer sync. Automated PDF quotation generation. Reduced quote turnaround from 20 min to under 2 min.',
      metric: '20 min → under 2 min per quote',
      details: [
        'Bidirectional SAP Business One integration: live products, customers, and pricing',
        'Automated PDF quotation generation with per-client custom branding',
        'Intelligent caching layer for frequent SAP queries',
        'Quote turnaround reduced from 20 minutes to under 2 minutes',
        'Multi-user system with quotation history and approval workflows',
      ],
    },
    'corporate-email-signatures': {
      title: 'Multi-Company Corporate Signature Generator',
      summary: 'Personalized HTML email signatures per employee and sub-company for a multinational. Built on Azure, Outlook-compatible. Zero manual setup for 200+ employees.',
      metric: '200+ employees, zero manual setup',
      details: [
        "Full system built from scratch and deployed on the client's Azure server via SSH",
        'Personalized HTML signatures per employee with per-company colors and logos',
        'Outlook-compatible with one-click export — zero manual configuration',
        'Covers 200+ employees across multiple companies in the same multinational',
        "Custom REST API integrating with the client's employee directory",
      ],
    },
    'workspace-booking-suite': {
      title: 'React Workspace Management Suite',
      summary: 'Three React apps for office space, parking, and meeting room management. 40% reduction in booking conflicts and full elimination of manual coordination processes.',
      metric: '40% fewer booking conflicts',
      details: [
        'Three React applications: office desks, parking spots, and meeting rooms',
        '40% reduction in booking conflicts',
        'Replaced manual coordination processes end to end',
      ],
    },
    'ai-assisted-portfolio': {
      title: 'Portfolio Built with AI-Assisted Development',
      summary: 'This site — built with Next.js and Tailwind CSS using Claude Code as the primary tool. Bilingual routes with hreflang, structured data, and an AI assistant (Vercel AI SDK + Groq) that answers questions about my profile.',
      details: [
        'Next.js App Router with fully separate /en and /es routes and hreflang alternates',
        'AI assistant built with the Vercel AI SDK on Groq, grounded only on the content of this site',
        'schema.org Person data and llms.txt so AI search tools describe my profile accurately',
        'Contact form with server-side validation and transactional email',
      ],
    },
  },
  es: {
    'adventist-church-guatemala': {
      title: 'Iglesia Adventista del Séptimo Día en Guatemala — Plataforma Nacional',
      summary: 'Sitio oficial de la Iglesia Adventista del Séptimo Día en Guatemala (Unión Guatemalteca, División Interamericana), construido siguiendo los lineamientos de marca de la iglesia a nivel mundial. CMS a medida, radio en vivo y una red de acceso nacional que replica la estructura de la iglesia, desde el país hasta cada congregación local.',
      metric: 'En producción en adventistas.org.gt',
      challenge: 'La iglesia necesitaba una sola plataforma oficial para todo el país que respetara al pie de la letra la identidad adventista mundial, que permitiera a cada nivel de la organización administrar solo su propio contenido y que fuera sencilla para voluntarios sin conocimientos técnicos.',
      details: [
        'Sitio público alineado a los lineamientos de marca adventista a nivel mundial: logotipo y símbolo oficiales, acentos de color de la marca y la séptima columna característica de la identidad en cada página pública',
        'CMS a medida con editor de texto enriquecido para noticias, comunicados oficiales con control de lectura, notificaciones, galerías, pastores, iglesias, clubes y eventos',
        'Reproductor de radio en vivo para Unión Radio GT y Orión Stereo que sigue sonando mientras se navega y recuerda la emisora, el volumen y si el visitante lo pausó',
        'Buscador de iglesias con mapa interactivo, horarios de culto y perfil del pastor de cada congregación',
        'Peticiones de oración con opción de visita pastoral, dirigidas al distrito responsable de cada solicitud',
        'Inscripción en línea a clubes juveniles (Conquistadores) y herramientas de secretaría: junta, votos y registro de asistencia',
      ],
      architecture: [
        'Jerarquía nacional en el modelo de datos: país → asociaciones → distritos → pastores → iglesias, con clubes, Grupos en Crecimiento y registros de secretaría bajo cada iglesia',
        'Red de acceso con cinco roles (super administrador, administrador general, administrador de distrito, administrador de club y secretaría de iglesia), cada uno limitado a las entidades que tiene asignadas',
        'Next.js App Router con Prisma sobre MariaDB; panel y APIs protegidos con NextAuth v5 y JWT en cookies httpOnly',
      ],
      decisions: [
        'Sin botón público de inicio de sesión: el personal entra desde una URL privada, con contraseñas cifradas con bcrypt y bloqueo por IP tras cinco intentos fallidos',
        'Las pantallas de administración usan su propio diseño a pantalla completa, mientras cada página pública conserva la séptima columna que exige la marca',
        'La paleta de la séptima columna cambia según la hora del visitante (amanecer, día, atardecer, noche) para darle vida a la identidad sin romper los lineamientos',
        'La compilación de producción se hace en local y se publica al servidor Node.js detrás de un proxy Apache, evitando los límites del hosting compartido',
      ],
    },
    'manyconnect-lead-routing': {
      title: 'ManyConnect — Asignación de Leads para Equipos de Venta por WhatsApp',
      summary: 'Desarrollado para Aumenta (contrato de servicios profesionales). Plataforma multiempresa que asigna en segundos cada lead de WhatsApp que llega desde ManyChat al asesor correcto, lo reasigna si nadie responde en 5 minutos y le da a cada marca tableros sobre cómo responde y vende su equipo.',
      metric: 'Leads sin atender reasignados a los 5 minutos',
      challenge: 'Las marcas que pautaban hacia WhatsApp perdían leads: los chats quedaban sin respuesta, los asesores se elegían a mano y nadie sabía qué campañas o asesores cerraban ventas.',
      details: [
        'Asignación por turnos (round robin) por departamento y sucursal, con grupos de respaldo cuando un departamento no tiene a nadie disponible',
        'Reasignación automática si el asesor no responde en 5 minutos, y una cola que libera los leads al empezar el horario de atención',
        'Los asesores se marcan disponibles desde WhatsApp; el sistema sigue la etapa de cada lead y muestra los atascados en un tablero Kanban',
        'Tableros de analítica de leads de pauta y orgánicos, tiempos de respuesta por asesor y modelos de interés, con exportación a Excel',
        'Sincronización cada hora con Meta Ads para relacionar cada lead con la campaña que lo generó',
        'Conector MCP para claude.ai con inicio de sesión OAuth, herramientas de solo lectura y acciones auditadas, para consultar y operar el sistema desde Claude',
      ],
      architecture: [
        'API en Next.js App Router sobre Vercel con Supabase Postgres; una función de base de datos hace la elección por turnos de forma atómica',
        'Multiempresa: cada tabla operativa lleva tenant_id y las llamadas a ManyChat usan las credenciales propias de cada marca',
        'Tareas programadas en Vercel Cron cada pocos minutos para reasignar, auditar y rescatar leads atascados, además de resúmenes diarios',
      ],
      decisions: [
        'Las reasignaciones programadas envían solo identificadores y vuelven a confirmar el asesor antes de dispararse, tras corregir una condición de carrera que atribuía mal los leads orgánicos',
        'Empresas de demostración con marcas ficticias y una bandeja simulada, para que el equipo comercial presente el producto sin exponer datos de clientes',
      ],
    },
    'leadquality-whatsapp-platform': {
      title: 'LeadQuality — Plataforma Multiempresa de Atención por WhatsApp con IA',
      summary: 'Desarrollado para Aumenta (contrato de servicios profesionales); en producción con clientes de Aumenta. Un SaaS (antes llamado Morpheus) donde un asistente con IA atiende al cliente por WhatsApp al instante, lo pasa al asesor correcto y le muestra al negocio en tiempo real quién espera, cuánto tarda su equipo en responder y qué conversaciones terminan en venta. Nace de ChatCenter, su versión alfa (una bandeja de WhatsApp propia con bot de IA), e incorpora la asignación de leads de ManyConnect, eliminando la dependencia de ManyChat.',
      metric: 'Cada negocio elige Groq, Claude, OpenAI o Gemini',
      details: [
        'Canal propio de WhatsApp sobre la Cloud API de Meta: mensajes entrantes y salientes, adjuntos, plantillas aprobadas y envíos masivos desde Excel',
        'Bandeja compartida en tiempo real con asignación, notas, etiquetas, respuestas rápidas y estados del chat (pendiente, atendido, cerrado, vendido, perdido con motivo)',
        'Constructor visual de flujos: inicios por palabra clave, anuncio o botón, preguntas que guardan datos, condiciones, pruebas en tu propio WhatsApp y métricas de abandono por paso',
        'Asistente con IA que responde por intención y deriva a áreas (Ventas, RRHH, Secretaría); cada negocio usa la IA de la plataforma o su propia clave, con el consumo de tokens medido por negocio',
        'Horarios de atención, reparto automático por porcentajes y asesores de respaldo por área',
        'Reportes con comparación de periodos y exportación a Excel',
        'App móvil en React Native (Expo), en desarrollo, que estoy construyendo con apoyo de IA: bandeja de chats, conversación, ficha del contacto, disponibilidad del equipo y tableros, con tiempo real por SSE, tokens en almacenamiento seguro con renovación rotativa y pruebas con Jest',
      ],
      architecture: [
        'Monorepo: API en Fastify con documentación OpenAPI, web en Next.js 16 y un paquete compartido con roles, esquemas Zod y un cliente HTTP tipado que usan la web y la futura app móvil',
        'Todo recurso de un negocio vive bajo /v1/tenants/:tenantId y se filtra por tenant_id en SQL; cada tabla tiene seguridad a nivel de fila activada',
        'Actualizaciones en tiempo real con Server-Sent Events que solo llevan identificadores, para que cada cliente vuelva a pedir los datos con sus propios permisos',
        'Migraciones en SQL puro aplicadas al arrancar; despliegue con Docker Compose en un VPS y n8n como motor de automatización opcional',
        'El motor de flujos corre antes que el asistente con IA: las versiones publicadas no cambian, así una conversación a la mitad termina con la versión con la que empezó',
        'Un adaptador por proveedor de IA (Groq, Anthropic, OpenAI, Google) con su SDK oficial y la misma respuesta estructurada, registrando los tokens de cada llamada',
      ],
      decisions: [
        'Primero el contrato de la API: esquema Zod, luego la ruta, luego el método del cliente; la interfaz nunca hace fetch a mano',
        'Los permisos se definen una sola vez y se verifican igual en la API y en la interfaz, con excepciones por persona además de los roles',
        'Los chats que atiende el bot no entran a la cola de los asesores hasta que pasan a una persona, así el equipo solo ve las conversaciones que necesitan atención humana',
      ],
    },
    'luzea-real-estate-landing': {
      title: 'Luzea Apartamentos — Landing Inmobiliaria',
      summary: 'Desarrollado para Aumenta (contrato de servicios profesionales). Landing de ventas para un complejo de apartamentos en San José Pinula, Guatemala, construida a partir del diseño en Figma en alrededor de una semana, con datos estructurados para SEO, analítica y captura de leads conectada a las automatizaciones del equipo de ventas.',
      metric: 'Construida desde el diseño de Figma en alrededor de una semana',
      details: [
        'Maquetación fiel al diseño de Figma, adaptable hasta teléfonos pequeños, con animaciones en las secciones clave',
        'Bloques de contenido que ayudan a decidir: comparación casa o apartamento, preguntas frecuentes, modelos y amenidades',
        'Modal "Agenda tu visita" que conserva el modelo de apartamento que el visitante estaba viendo, y un formulario que califica el presupuesto del lead',
        'Leads enviados por webhook a los flujos de automatización del equipo de ventas',
        'Datos schema.org de tipo ApartmentComplex y FAQPage, imagen Open Graph, sitemap y Google Tag Manager para medir campañas',
      ],
    },
    'aire-libre-firearms-catalog': {
      title: 'Aire Libre — Ecosistema de Ventas para una Armería Formal',
      summary: 'Desarrollado para Aumenta (contrato de servicios profesionales). Aire Libre, armería formal en Guatemala con 8 sucursales físicas, pasó de una web sin datos dinámicos a un ecosistema de cierre de ventas: catálogo administrado en Payload CMS, chatbot de WhatsApp con IA de Claude, conexión por API con su CRM y un administrador de publicidad para los banners del sitio. La compra y el trámite legal ante DIGECAM se completan en tienda.',
      metric: '5 armas vendidas por el bot de WhatsApp con Claude en las primeras 2 semanas, sin pauta',
      challenge: 'La tienda tenía una web sin datos dinámicos: no se podían actualizar productos sin un desarrollador y el visitante no tenía un camino directo para convertir su interés en una venta. El objetivo era un sitio que el equipo pudiera manejar solo y que llevara a cada cliente interesado hasta ventas.',
      details: [
        'Catálogo de más de 150 fichas de producto en 7 categorías, con búsqueda por marca, calibre o modelo',
        'Administrador en Payload CMS donde el equipo gestiona productos, categorías, promociones y contenido del sitio',
        'Conexión por API con el CRM del cliente, para que los leads del sitio lleguen al equipo de ventas',
        'Chatbot con IA en WhatsApp, conectado a Claude, que recibe las cotizaciones desde cada producto y sección en lugar de un pago en línea, acorde a cómo funciona la venta regulada en Guatemala',
        'Administrador de publicidad para los banners y ventanas promocionales del sitio',
        'Página de sucursales (8 tiendas), página de cumplimiento DIGECAM y página del Club Aire Libre',
        'Datos estructurados de producto (schema.org) y sitemap XML para buscadores',
      ],
      results: [
        'De una web sin datos dinámicos a un ecosistema de ventas: catálogo, chatbot con IA, CRM y administrador de publicidad trabajando juntos',
        '5 armas vendidas desde la web por medio del bot de WhatsApp con Claude en las primeras 2 semanas, sin pauta publicitaria',
      ],
    },
    'aumenta-tasks-telegram-bot': {
      title: 'Tareas de Aumenta — Bot de Telegram para Gestionar el Trabajo del Equipo',
      summary: 'Aporte a la plataforma interna de tareas de Aumenta (PHP), desarrollada por un equipo pequeño. Construí el bot de Telegram con el que el equipo recibe, crea, actualiza y cierra tareas desde Telegram sin abrir la web, y apoyé en el chat en tiempo real con Socket.IO.',
      metric: 'Tareas gestionadas de principio a fin desde Telegram',
      details: [
        'Webhook de Telegram con vinculación de cuentas y menú de botones',
        'Creación guiada de tareas con búsqueda de cliente y proyecto, limitada por rol al CTO y a los coordinadores',
        'Avisos a responsables y aprobadores; cada persona registra avances o rechaza una tarea con motivo respondiéndole al bot',
        'Recordatorios diarios desde una tarea programada y el comando /tareas con lo pendiente de cada persona',
        'Carga masiva de tareas respondiéndole al bot con un CSV, validado antes de insertar',
        'Apoyo al equipo en el chat en tiempo real hecho con Socket.IO',
      ],
    },
    'shopify-fel-ecommerce': {
      title: 'Plataforma E-Commerce con FEL y Automatización de Envíos',
      summary: 'Plataforma Shopify a la medida con facturación electrónica FEL (SAT Guatemala), automatización de envíos con varias transportistas y panel de administración. Reducción del 70% en el tiempo de procesamiento de órdenes.',
      metric: '70% menos tiempo por orden',
      details: [
        'Integración de facturación electrónica FEL con el SAT de Guatemala directamente desde Shopify',
        'Automatización de envíos con varias transportistas (Guatex, DHL, recogida local) sin intervención manual',
        'Panel de administración con control de inventario, órdenes y reportes en tiempo real',
        'Reducción del 70% en tiempo de procesamiento de órdenes gracias a flujos automatizados',
        'Desarrollo acelerado con Claude Code: sistema completo desplegado en semanas, no meses',
      ],
    },
    'cinema-ticketing-platform': {
      title: 'AlbaCinema — Plataforma de Reservas y Boletería para Cadena de Cines Nacional',
      summary: 'Plataforma de venta de butacas para una cadena de cines nacional con varios proveedores de pago. Boletería con QR, filtros avanzados de horarios y resolución de errores de pago en producción.',
      metric: 'Cientos de transacciones al día',
      details: [
        'Plataforma de alta demanda: múltiples funciones simultáneas con cientos de transacciones diarias',
        'Sistema de boletería QR con validación en sala en tiempo real',
        'Conciliación de pagos con varios proveedores (Visa, Mastercard, efectivo)',
        'Filtros avanzados de selección de butaca por zona, accesibilidad y precio',
        'Resolución de errores críticos de conexión con puntos de pago en producción, sin caídas',
      ],
    },
    'sap-quotation-platform': {
      title: 'ERP de Cotizaciones con Integración SAP Business One',
      summary: 'Sistema conectado en tiempo real a SAP Business One: sincronización de catálogo, precios y clientes. Generación automática de cotizaciones en PDF. Tiempo de cotización reducido de 20 min a menos de 2 min.',
      metric: '20 min → menos de 2 min por cotización',
      details: [
        'Integración bidireccional con SAP Business One: productos, clientes y precios en tiempo real',
        'Generación automática de cotizaciones en PDF con la marca de cada cliente',
        'Caché inteligente para consultas frecuentes a SAP',
        'Reducción del tiempo de cotización de 20 minutos a menos de 2 minutos',
        'Sistema multiusuario con historial de cotizaciones y aprobaciones',
      ],
    },
    'corporate-email-signatures': {
      title: 'Generador de Firmas Corporativas Multiempresa',
      summary: 'Firmas HTML personalizadas por colaborador y por empresa de una multinacional. Desarrollado en Azure, compatible con Outlook. Cero configuración manual para más de 200 empleados.',
      metric: 'Más de 200 empleados, cero configuración manual',
      details: [
        'Sistema completo desarrollado desde cero e instalado en el servidor Azure del cliente vía SSH',
        'Firmas HTML personalizadas por colaborador con los colores y logos de cada empresa',
        'Compatible con Outlook sin configuración manual — exportación con un clic',
        'Cubre a más de 200 empleados de varias empresas de la misma multinacional',
        'API REST propia integrada con el directorio de empleados del cliente',
      ],
    },
    'workspace-booking-suite': {
      title: 'Suite de Apps React para Gestión de Espacios de Trabajo',
      summary: 'Tres aplicaciones React para gestionar espacios de oficina, parqueos y salas de reunión. Reducción del 40% en conflictos de reserva y eliminación de procesos manuales.',
      metric: '40% menos conflictos de reserva',
      details: [
        'Tres aplicaciones React: escritorios, parqueos y salas de reunión',
        'Reducción del 40% en conflictos de reserva',
        'Sustitución completa de los procesos manuales de coordinación',
      ],
    },
    'ai-assisted-portfolio': {
      title: 'Portafolio Construido con Desarrollo Asistido por IA',
      summary: 'Este sitio, construido con Next.js y Tailwind CSS usando Claude Code como herramienta principal. Rutas bilingües con hreflang, datos estructurados y un asistente con IA (Vercel AI SDK + Groq) que responde preguntas sobre mi perfil.',
      details: [
        'Next.js App Router con rutas /en y /es completamente separadas y alternativas hreflang',
        'Asistente con IA hecho con el Vercel AI SDK sobre Groq, que responde solo con el contenido de este sitio',
        'Datos schema.org de tipo Person y llms.txt para que los buscadores con IA describan bien mi perfil',
        'Formulario de contacto con validación en servidor y envío de correo transaccional',
      ],
    },
  },
};

export const getProjects = (locale: Locale): Project[] =>
  projectBase.map((base) => ({ ...base, ...projectText[locale][base.slug] }));

export const getProject = (locale: Locale, slug: string): Project | undefined =>
  getProjects(locale).find((p) => p.slug === slug);

export const projectSlugs = projectBase.map((p) => p.slug);

export const skills = [
  { category: 'AI-Assisted Dev', items: ['Claude Code (CLI)', 'GitHub Copilot', 'Cursor', 'Agent guides (AGENTS.md / CLAUDE.md)', 'AI Workflows (3+ yrs)'], isAI: true },
  { category: 'AI in Products', items: ['LLM APIs: Groq, Anthropic, OpenAI, Gemini', 'Structured outputs & intent routing', 'AI agents & MCP servers', 'n8n automations', 'WhatsApp Cloud API bots', 'Vercel AI SDK'], isAI: true },
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'React Flow', 'HTML/CSS'] },
  { category: 'Backend', items: ['Node.js', 'Fastify', 'PHP', 'NestJS', 'REST APIs & OpenAPI', 'PostgreSQL', 'MySQL / MariaDB', 'Prisma', 'Supabase', 'Server-Sent Events', 'Telegram Bot API', 'GraphQL', 'SAP APIs'] },
  { category: 'Mobile', items: ['React Native', 'Expo & Expo Router', 'TanStack Query', 'Secure token storage', 'Jest + Testing Library'] },
  { category: 'Infrastructure', items: ['Docker & Docker Compose', 'Vercel', 'AWS Lambda', 'Azure', 'Serverless', 'Linode/VPS', 'SSH', 'GitHub Actions CI', 'Git'] },
];

const dictionaries = {
  en: {
    meta: {
      title: 'Alan Cifuentes | Senior Full Stack Engineer — Node.js, TypeScript, React, AI-Assisted',
      description: 'Senior Full Stack Engineer with 6+ years building production-grade systems. Node.js, TypeScript, React/Next.js, PostgreSQL, AWS. 3+ years of daily AI-assisted development (Claude Code, GitHub Copilot). Open to remote roles with US/European companies.',
      ogDescription: 'Senior Full Stack Engineer delivering production-grade systems 3-4x faster with AI-assisted workflows. Open to remote roles.',
    },
    switchLanguage: { label: 'Español', aria: 'Ver el sitio en español' },
    themeToggle: 'Toggle light/dark theme',
    skipToContent: 'Skip to content',
    ui: {
      nav: { home: 'Home', about: 'About', automation: 'Automation', experience: 'Resume', projects: 'Projects', contact: 'Contact' },
      menu: 'Open menu',
      closeMenu: 'Close menu',
      hireMe: "Let's talk",
      greeting: "Hi, I'm",
      iAm: "I'm a",
      roles: ['Senior Full Stack Engineer', 'AI automation builder', 'Node.js & TypeScript developer', 'WhatsApp & LLM integrator'],
      scrollTop: 'Back to top',
      aboutTag: 'Who I am',
      aboutHeading: 'Production-grade systems, delivered faster with AI',
      details: { experience: 'Experience', experienceValue: '6+ years', basedIn: 'Based in', email: 'Email', availability: 'Availability', languages: 'Languages', languagesValue: 'Spanish · English', aiSince: 'AI-assisted', aiSinceValue: 'Daily, since 2022' },
      focusTag: 'Focus areas',
      aiTag: 'How I work',
      automationTag: 'What I build',
      automationCta: { title: 'See it working, not just described', text: 'Try a mini version of the flow builder below: connect three steps and a WhatsApp lead reaches me.', button: 'Try the flow demo' },
      skillsTag: 'Toolbox',
      resumeTag: 'Resume',
      resumeIntro: 'Building software since 2017 — from network projects and internal tools to enterprise integrations and AI platforms in production.',
      experienceBadge: 'Experience',
      experienceHeading: 'Professional journey',
      skillsBadge: 'Skills',
      skillsHeading: 'Technical stack',
      current: 'Current',
      projectsTag: 'Portfolio',
      projectsIntro: 'Platforms in production, enterprise integrations and AI products. Each one has a case study with what I built and how.',
      filters: { all: 'All work', flagship: 'Flagship', ai: 'AI & automation', live: 'Live' },
      bottomTitle: 'Like what you see?',
      bottomText: 'I take remote roles and projects with teams in the US and Europe.',
      bottomCta: "Let's work together",
      contactTag: 'Contact',
      location: 'Location',
      localTime: 'My local time',
      yourTime: 'Your time',
      footerAbout: 'Senior Full Stack Engineer in Guatemala. I build production systems, integrations and AI automations for remote teams.',
      footerLinks: 'Sections',
      footerProjects: 'Featured work',
      footerContact: 'Contact',
      rights: 'All rights reserved.',
    },
    time:{ title: 'Time zones', mine: "Alan's time (Guatemala)", yours: 'Your time', same: 'Same time zone as you', close: 'Close' },
    hero: {
      openToRemote: 'Open to remote opportunities',
      location: 'Guatemala — Remote',
      tagline: 'Delivering production-grade systems 3-4x faster with AI-assisted workflows',
      subtitle: '6+ years Full Stack experience · Node.js · TypeScript · React/Next.js · PostgreSQL · AWS · AI-assisted since 2022',
      stats: [
        { value: '6+', label: 'yrs exp.' },
        { value: '3-4x', label: 'faster' },
        { value: 'AI', label: 'since 2022' },
      ],
      photoAlt: 'Alan Cifuentes — Senior Full Stack Engineer',
    },
    about: {
      title: 'About Me',
      paragraphs: [
        "Full stack engineer with 6+ years architecting e-commerce platforms, enterprise integration systems, and high-traffic applications. Throughout that career I've led projects involving SAP, Shopify, FEL electronic invoicing, and high-demand platforms.",
        "Since 2022 — on top of that solid foundation — I've integrated Claude Code and GitHub Copilot into my daily workflow. This isn't about replacing engineering judgment: it's about multiplying output while maintaining the rigorous quality and security standards I built over years of real production work.",
        'The result: I ship in days what used to take weeks, with the confidence of someone who has seen systems fail in production and knows exactly where to draw the line.',
      ],
      areas: ['Full Stack Development', 'Infrastructure & DevOps', 'Project Management', 'Technical Leadership'],
    },
    automation: {
      eyebrow: 'Automation & Applied AI',
      title: 'AI that runs inside the product, not just in my editor',
      intro: 'Beyond using AI to write code, I build it into products: WhatsApp bots that answer by intent, visual automation flows, LLM integrations across providers, and connectors that let Claude operate real systems.',
      seeCaseStudy: 'See it in the case study',
      items: [
        {
          title: 'Visual flow builder',
          body: 'Drag-and-drop canvas (React Flow) where each business decides what happens in its WhatsApp conversations: keyword, ad, and template-button triggers, questions that save customer data, conditions, waits, and handoffs. Published versions never change, so a conversation in progress finishes on its own version.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'AI replies by intent',
          body: 'An "Answer with AI" step returns structured output with an intent and a reply. When it detects an intent it exits through that branch; otherwise it answers from the business’s own knowledge base (up to 20,000 characters) and waits. If the AI fails, the conversation moves on with a note instead of breaking.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Assistant that can launch flows',
          body: 'The assistant starts a flow when it fits — to send the exact product sheet or image — and keeps answering with that context. It validates and saves the data it collects into the customer record, and hands the chat to a person when needed; a human reply pauses the bot.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Bring your own model',
          body: 'Each business uses the platform’s AI or its own key for Groq, Anthropic, OpenAI, or Google. Keys are tested before saving and stored encrypted, every call records its tokens, and Claude calls use prompt caching. If a business’s key fails, the chat goes to the team instead of silently using the platform’s key.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'n8n as engine or as a step',
          body: 'Per-business n8n webhooks signed with a 2-minute JWT bound to the request body. Bot turns are idempotent per message in Postgres, message bursts are grouped, and a failed call retries once before pausing the bot and leaving a note for the team in the conversation.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Follow-ups and drop-off metrics',
          body: 'Automatic re-contact when a customer leaves a flow halfway (after 5 minutes to 23 hours, once per silence), plus per-exit counts and a "where they drop off" view so the business can fix the step that loses people.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Scheduled automations',
          body: 'Cron jobs that reassign unattended leads every 3 minutes, audit assignments every 5, sync Meta Ads every hour, and send daily digests.',
          project: 'manyconnect-lead-routing',
        },
        {
          title: 'MCP connector for Claude',
          body: 'An MCP server with OAuth sign-in, so managers can query ManyConnect and run audited actions just by talking to Claude.',
          project: 'manyconnect-lead-routing',
        },
      ],
    },
    flowGame: {
      eyebrow: 'Interactive demo',
      title: 'Build the flow to reach me',
      intro: 'A mini version of the flow builder I made for LeadQuality, built with the same library (React Flow). Connect the steps 1 → 2 → 3 so a WhatsApp lead reaches me. One connection is wrong: remove it first.',
      howTo: 'Drag from a step’s outgoing dot to the incoming dot of the next step. On a phone, tap one dot and then the other. Tap a connection to remove it.',
      nodes: {
        trigger: { title: 'WhatsApp message', sub: 'Start · any message' },
        ai: { title: 'Answer with AI', sub: 'Intent: hiring' },
        handoff: { title: 'Hand off to Alan', sub: 'Opens the contact form' },
        wait: { title: 'Wait 23 h', sub: 'Wait for a reply' },
        tag: { title: 'Tag as spam', sub: 'Label' },
        template: { title: 'Send template', sub: 'Outside the 24 h window' },
      },
      review: {
        title: 'Review',
        link12: 'Step ① connects to ②',
        link23: 'Step ② connects to ③',
        wrong: '{n} connection(s) don’t lead to Alan — tap to remove',
        ready: 'Flow published',
      },
      hint: 'Hint',
      hintText: 'Start from the outgoing dot of ①. The connection from ① to "Wait 23 h" is a trap.',
      solve: 'Solve it for me',
      reset: 'Reset',
      openForm: 'Open the contact form',
      preview: {
        title: 'Test preview',
        empty: 'Connect 1 → 2 → 3 to test the flow here.',
        customer: 'Hi! I’m hiring a full stack engineer who works with AI.',
        intent: 'Intent detected: hiring',
        reply: 'Great! Let me pass you to Alan so he can reply personally.',
        handoff: 'Conversation handed to Alan',
      },
      modalTitle: 'Leave your details and I’ll reply personally',
      close: 'Close',
    },
    skillsTitle: 'Technical Skills',
    experience: {
      title: 'Professional Experience',
      items: [
        {
          title: 'Technology & Automation Coordinator',
          company: 'Aumenta · professional services contract',
          period: '2026 — Present',
          description: 'Promoted in 2026 to coordinate Aumenta’s technology and automation work. I design and build the agency’s WhatsApp and AI platforms (LeadQuality, ManyConnect), its automations with n8n and LLMs, internal tools such as the Telegram bot for task management, and client sites such as Luzea and Aire Libre — using AI-assisted workflows every day.',
          highlights: ['WhatsApp Cloud API · AI bots', 'n8n · LLM integrations · MCP', 'React Native (Expo)', 'Node.js · Fastify · Next.js · PHP'],
        },
        {
          title: 'Senior Full Stack Developer & Tech Lead',
          company: 'Aumenta · professional services contract',
          period: '2022 — 2026',
          description: 'Architecture and development of e-commerce platforms, enterprise integration systems, and high-traffic applications. Pioneer in AI-assisted workflows (Claude Code, GitHub Copilot) reducing delivery times by 3-4x. Technical lead on projects integrating Shopify, SAP Business One, and electronic invoicing systems.',
          highlights: ['Node.js · TypeScript · React/Next.js', 'Shopify API · SAP Business One', '6+ yrs experience · AI-assisted since 2022', 'FEL · Electronic Invoicing GT'],
        },
        {
          title: 'Full Stack Developer & Systems Integrator',
          company: 'Independent / Corporate Clients',
          period: '2019 — 2022',
          description: 'Development of internal management systems, enterprise API integrations, and automation solutions for multinational companies. Built tools that eliminated repetitive manual processes and improved operational efficiency.',
          highlights: ['SAP Business One Integration', 'Azure · SSH · REST APIs', 'Corporate Digital Signatures', 'Automated Quotation Systems'],
        },
        {
          title: 'Technology Project Manager & Full Stack Developer',
          company: 'Corporate sector — Guatemala',
          period: '2017 — 2019',
          description: 'Led network and communications infrastructure projects. Developed web applications for space, parking, and office resource management. Coordinated technical teams and delivered projects under tight deadlines.',
          highlights: ['Technology Project Management', 'React · JavaScript · PHP', 'Network Infrastructure', 'Technical Team Leadership'],
        },
      ],
    },
    projects: {
      title: 'Featured Projects',
      readCaseStudy: 'Read case study',
      flagship: 'Flagship',
      privateProject: 'Private project',
      live: 'Live',
      badges: { accelerated: 'AI-Accelerated', enhanced: 'AI-Enhanced', performance: 'High-Performance' } as Record<BadgeType, string>,
    },
    caseStudy: {
      back: 'Back to all projects',
      keyResult: 'Key result',
      visitSite: 'Visit the live site',
      openApp: 'Open the app (sign-in required)',
      challenge: 'The challenge',
      built: 'What I built',
      architecture: 'Architecture',
      decisions: 'Key decisions',
      results: 'Results',
      stack: 'Stack',
      screenshots: 'Screenshots',
      privateNote: 'Client project under NDA — code and live URL are private.',
      ctaTitle: 'Want to know more about this project?',
      ctaText: 'Ask the AI assistant, or write to me directly.',
      otherProjects: 'Other projects',
    },
    contact: {
      title: 'Ready to collaborate?',
      text: "Available for remote roles with US/European companies. If you have an interesting project or are looking for a senior engineer with real-world AI-assisted development experience, let's talk.",
      emailMe: 'Email me',
      copy: 'Copy email',
      copied: 'Copied!',
      linkedin: 'Connect on LinkedIn',
      github: 'View my code',
      bookCall: 'Book a call',
      downloadCv: 'Download CV (PDF)',
      form: {
        title: 'Send me a message',
        name: 'Name',
        email: 'Email',
        company: 'Company (optional)',
        message: 'Message',
        send: 'Send message',
        sending: 'Sending…',
        success: "Thanks! Your message is on its way — I'll reply within one business day.",
        error: 'Something went wrong. Please email me directly at',
        invalid: 'Please fill in your name, a valid email, and a message (10+ characters).',
      },
    },
    chat: {
      open: 'Ask AI about Alan',
      title: 'Ask about Alan',
      subtitle: 'AI assistant · answers only from this site',
      greeting: "Hi! I'm an AI assistant. Ask me anything about Alan's experience, projects, or skills.",
      placeholder: 'e.g. Has he worked with SAP?',
      send: 'Send',
      close: 'Close chat',
      suggestions: [
        'What is his experience with e-commerce integrations?',
        'Has he worked with SAP Business One?',
        'How does he use AI in his workflow?',
        'Is he available for remote work in US time zones?',
      ],
      error: 'The assistant is unavailable right now. You can email Alan directly at',
      disclaimer: 'AI answers can be imperfect — confirm details with Alan.',
    },
    footer: 'Built with Next.js · Tailwind CSS · Claude Code',
  },
  es: {
    meta: {
      title: 'Alan Cifuentes | Senior Full Stack Engineer — Node.js, TypeScript, React, desarrollo asistido por IA',
      description: 'Ingeniero Full Stack Senior con más de 6 años construyendo sistemas en producción. Node.js, TypeScript, React/Next.js, PostgreSQL, AWS. Más de 3 años de desarrollo diario asistido por IA (Claude Code, GitHub Copilot). Disponible para roles remotos con empresas de EE. UU. y Europa.',
      ogDescription: 'Ingeniero Full Stack Senior que entrega sistemas listos para producción 3-4x más rápido con flujos asistidos por IA. Disponible para roles remotos.',
    },
    switchLanguage: { label: 'English', aria: 'View the site in English' },
    themeToggle: 'Cambiar tema claro/oscuro',
    skipToContent: 'Saltar al contenido',
    ui: {
      nav: { home: 'Inicio', about: 'Sobre mí', automation: 'Automatización', experience: 'Trayectoria', projects: 'Proyectos', contact: 'Contacto' },
      menu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      hireMe: 'Hablemos',
      greeting: 'Hola, soy',
      iAm: 'Soy',
      roles: ['Ingeniero Full Stack Senior', 'creador de automatizaciones con IA', 'desarrollador Node.js y TypeScript', 'integrador de WhatsApp y LLMs'],
      scrollTop: 'Volver arriba',
      aboutTag: 'Quién soy',
      aboutHeading: 'Sistemas listos para producción, entregados más rápido con IA',
      details: { experience: 'Experiencia', experienceValue: 'Más de 6 años', basedIn: 'Ubicación', email: 'Correo', availability: 'Disponibilidad', languages: 'Idiomas', languagesValue: 'Español · Inglés', aiSince: 'Asistido por IA', aiSinceValue: 'A diario, desde 2022' },
      focusTag: 'Áreas',
      aiTag: 'Cómo trabajo',
      automationTag: 'Lo que construyo',
      automationCta: { title: 'Míralo funcionar, no solo descrito', text: 'Prueba abajo una versión mini del constructor de flujos: conecta tres pasos y un cliente de WhatsApp llega hasta mí.', button: 'Probar la demo del flujo' },
      skillsTag: 'Herramientas',
      resumeTag: 'Trayectoria',
      resumeIntro: 'Construyendo software desde 2017: desde proyectos de redes y herramientas internas hasta integraciones empresariales y plataformas de IA en producción.',
      experienceBadge: 'Experiencia',
      experienceHeading: 'Recorrido profesional',
      skillsBadge: 'Habilidades',
      skillsHeading: 'Stack técnico',
      current: 'Actual',
      projectsTag: 'Portafolio',
      projectsIntro: 'Plataformas en producción, integraciones empresariales y productos con IA. Cada uno tiene un caso de estudio con lo que construí y cómo.',
      filters: { all: 'Todo', flagship: 'Destacados', ai: 'IA y automatización', live: 'En línea' },
      bottomTitle: '¿Te gusta lo que ves?',
      bottomText: 'Acepto roles remotos y proyectos con equipos en EE. UU. y Europa.',
      bottomCta: 'Trabajemos juntos',
      contactTag: 'Contacto',
      location: 'Ubicación',
      localTime: 'Mi hora local',
      yourTime: 'Tu hora',
      footerAbout: 'Ingeniero Full Stack Senior en Guatemala. Construyo sistemas en producción, integraciones y automatizaciones con IA para equipos remotos.',
      footerLinks: 'Secciones',
      footerProjects: 'Proyectos destacados',
      footerContact: 'Contacto',
      rights: 'Todos los derechos reservados.',
    },
    time:{ title: 'Zonas horarias', mine: 'Hora de Alan (Guatemala)', yours: 'Tu hora', same: 'Estás en la misma zona horaria', close: 'Cerrar' },
    hero: {
      openToRemote: 'Disponible para roles remotos',
      location: 'Guatemala — Remoto',
      tagline: 'Entrego sistemas listos para producción 3-4x más rápido con flujos de trabajo asistidos por IA',
      subtitle: 'Más de 6 años en desarrollo Full Stack · Node.js · TypeScript · React/Next.js · PostgreSQL · AWS · Asistido por IA desde 2022',
      stats: [
        { value: '6+', label: 'años exp.' },
        { value: '3-4x', label: 'más rápido' },
        { value: 'IA', label: 'desde 2022' },
      ],
      photoAlt: 'Alan Cifuentes — Ingeniero Full Stack Senior',
    },
    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Ingeniero full stack con más de 6 años diseñando plataformas de comercio electrónico, sistemas de integración empresarial y aplicaciones de alta demanda. En ese tiempo he liderado proyectos con SAP, Shopify, facturación electrónica FEL y plataformas de alto tráfico.',
        'Desde 2022, sobre esa base, integro Claude Code y GitHub Copilot en mi trabajo diario. No se trata de reemplazar el criterio de ingeniería, sino de multiplicar la producción manteniendo los mismos estándares de calidad y seguridad que construí en años de trabajo real.',
        'El resultado: entrego en días lo que antes tomaba semanas, con la confianza de quien ha visto fallar sistemas en producción y sabe exactamente dónde poner los límites.',
      ],
      areas: ['Desarrollo Full Stack', 'Infraestructura y DevOps', 'Gestión de proyectos', 'Liderazgo técnico'],
    },
    automation: {
      eyebrow: 'Automatizaciones e IA aplicada',
      title: 'IA que trabaja dentro del producto, no solo en mi editor',
      intro: 'Además de usar IA para programar, la integro en productos: bots de WhatsApp que responden por intención, flujos de automatización visuales, integraciones con varios proveedores de modelos de lenguaje y conectores para que Claude opere sistemas reales.',
      seeCaseStudy: 'Verlo en el caso de estudio',
      items: [
        {
          title: 'Constructor visual de flujos',
          body: 'Lienzo de arrastrar y soltar (React Flow) donde cada negocio decide qué pasa en sus conversaciones de WhatsApp: inicios por palabra clave, anuncio o botón de plantilla, preguntas que guardan datos del cliente, condiciones, esperas y pase a un asesor. Las versiones publicadas no cambian, así una conversación a la mitad termina con su propia versión.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Respuestas con IA por intención',
          body: 'Un paso "Responder con IA" devuelve una salida estructurada con la intención y la respuesta. Si detecta una intención, sale por esa rama; si no, responde con la información del propio negocio (hasta 20.000 caracteres) y espera. Si la IA falla, la conversación sigue con una nota en lugar de romperse.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Asistente que lanza flujos',
          body: 'El asistente inicia un flujo cuando conviene, para enviar la ficha o imagen exacta del producto, y sigue respondiendo con ese contexto. Valida y guarda en la ficha del cliente los datos que recoge, y pasa el chat a una persona cuando hace falta; si alguien del equipo responde, el bot se pausa.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Cada negocio elige su modelo',
          body: 'Cada negocio usa la IA de la plataforma o su propia clave de Groq, Anthropic, OpenAI o Google. Las claves se prueban antes de guardarse y quedan cifradas, cada llamada registra sus tokens y las llamadas a Claude usan caché del prompt. Si la clave de un negocio falla, el chat pasa al equipo en vez de usar en silencio la clave de la plataforma.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'n8n como motor o como paso',
          body: 'Webhooks de n8n por negocio firmados con un JWT de 2 minutos atado al cuerpo de la petición. Los turnos del bot son idempotentes por mensaje en Postgres, las ráfagas de mensajes se agrupan y una llamada fallida se reintenta una vez antes de pausar el bot y dejarle una nota al equipo en la conversación.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Re-contacto y métricas de abandono',
          body: 'Re-contacto automático cuando el cliente deja un flujo a medias (de 5 minutos a 23 horas, una vez por silencio), más conteos por salida y una vista de "dónde abandonan" para que el negocio corrija el paso que pierde gente.',
          project: 'leadquality-whatsapp-platform',
        },
        {
          title: 'Automatizaciones programadas',
          body: 'Tareas programadas que reasignan leads sin atender cada 3 minutos, auditan asignaciones cada 5, sincronizan Meta Ads cada hora y envían resúmenes diarios.',
          project: 'manyconnect-lead-routing',
        },
        {
          title: 'Conector MCP para Claude',
          body: 'Un servidor MCP con inicio de sesión OAuth, para que los gerentes consulten ManyConnect y ejecuten acciones auditadas solo conversando con Claude.',
          project: 'manyconnect-lead-routing',
        },
      ],
    },
    flowGame: {
      eyebrow: 'Demo interactiva',
      title: 'Arma el flujo para llegar a mí',
      intro: 'Una versión mini del constructor de flujos que hice para LeadQuality, con la misma librería (React Flow). Conecta los pasos 1 → 2 → 3 para que un lead de WhatsApp llegue hasta mí. Hay una conexión equivocada: quítala primero.',
      howTo: 'Arrastra desde el punto de salida de un paso hasta el punto de entrada del siguiente. En el celular, toca un punto y luego el otro. Toca una conexión para quitarla.',
      nodes: {
        trigger: { title: 'Mensaje de WhatsApp', sub: 'Inicio · cualquier mensaje' },
        ai: { title: 'Responder con IA', sub: 'Intención: contratar' },
        handoff: { title: 'Pasar a Alan', sub: 'Abre el formulario de contacto' },
        wait: { title: 'Esperar 23 h', sub: 'Espera una respuesta' },
        tag: { title: 'Etiquetar como spam', sub: 'Etiqueta' },
        template: { title: 'Enviar plantilla', sub: 'Fuera de la ventana de 24 h' },
      },
      review: {
        title: 'Revisión',
        link12: 'El paso ① conecta con ②',
        link23: 'El paso ② conecta con ③',
        wrong: '{n} conexión(es) no llevan a Alan; tócalas para quitarlas',
        ready: 'Flujo publicado',
      },
      hint: 'Pista',
      hintText: 'Empieza desde el punto de salida de ①. La conexión de ① a "Esperar 23 h" es una trampa.',
      solve: 'Resuélvelo por mí',
      reset: 'Reiniciar',
      openForm: 'Abrir el formulario de contacto',
      preview: {
        title: 'Vista previa',
        empty: 'Conecta 1 → 2 → 3 para probar el flujo aquí.',
        customer: '¡Hola! Busco un ingeniero full stack que trabaje con IA.',
        intent: 'Intención detectada: contratar',
        reply: '¡Excelente! Te paso con Alan para que te responda personalmente.',
        handoff: 'Conversación pasada a Alan',
      },
      modalTitle: 'Déjame tus datos y te respondo personalmente',
      close: 'Cerrar',
    },
    skillsTitle: 'Habilidades técnicas',
    experience: {
      title: 'Experiencia profesional',
      items: [
        {
          title: 'Coordinador de Tecnología y Automatizaciones',
          company: 'Aumenta · contrato de servicios profesionales',
          period: '2026 — Presente',
          description: 'Promovido en 2026 para coordinar el trabajo de tecnología y automatizaciones de Aumenta. Diseño y construyo las plataformas de WhatsApp e IA de la agencia (LeadQuality, ManyConnect), sus automatizaciones con n8n y modelos de lenguaje, herramientas internas como el bot de Telegram para gestionar tareas y sitios para clientes como Luzea y Aire Libre, usando flujos asistidos por IA todos los días.',
          highlights: ['WhatsApp Cloud API · bots con IA', 'n8n · integración de LLMs · MCP', 'React Native (Expo)', 'Node.js · Fastify · Next.js · PHP'],
        },
        {
          title: 'Senior Full Stack Developer & Tech Lead',
          company: 'Aumenta · contrato de servicios profesionales',
          period: '2022 — 2026',
          description: 'Arquitectura y desarrollo de plataformas de comercio electrónico, sistemas de integración empresarial y aplicaciones de alta demanda. Pionero en flujos de trabajo asistidos por IA (Claude Code, GitHub Copilot) que redujeron los tiempos de entrega 3-4x. Líder técnico en proyectos con Shopify, SAP Business One y facturación electrónica.',
          highlights: ['Node.js · TypeScript · React/Next.js', 'Shopify API · SAP Business One', '6+ años de experiencia · IA desde 2022', 'FEL · Facturación electrónica GT'],
        },
        {
          title: 'Full Stack Developer & Systems Integrator',
          company: 'Proyectos independientes / Clientes corporativos',
          period: '2019 — 2022',
          description: 'Desarrollo de sistemas de gestión interna, integraciones con APIs empresariales y soluciones de automatización para empresas multinacionales. Herramientas que eliminaron procesos manuales repetitivos y mejoraron la eficiencia operativa.',
          highlights: ['Integración SAP Business One', 'Azure · SSH · APIs REST', 'Firmas digitales corporativas', 'Sistemas de cotización automática'],
        },
        {
          title: 'Technology Project Manager & Full Stack Developer',
          company: 'Sector corporativo — Guatemala',
          period: '2017 — 2019',
          description: 'Liderazgo de proyectos de infraestructura de redes y comunicaciones. Desarrollo de aplicaciones web para gestión de espacios, parqueos y recursos de oficina. Coordinación de equipos técnicos y entrega de proyectos con plazos ajustados.',
          highlights: ['Gestión de proyectos tecnológicos', 'React · JavaScript · PHP', 'Infraestructura de redes', 'Liderazgo técnico de equipos'],
        },
      ],
    },
    projects: {
      title: 'Proyectos destacados',
      readCaseStudy: 'Ver caso de estudio',
      flagship: 'Destacado',
      privateProject: 'Proyecto privado',
      live: 'En vivo',
      badges: { accelerated: 'Acelerado con IA', enhanced: 'Potenciado con IA', performance: 'Alto rendimiento' } as Record<BadgeType, string>,
    },
    caseStudy: {
      back: 'Volver a todos los proyectos',
      keyResult: 'Resultado clave',
      visitSite: 'Ver el sitio en vivo',
      openApp: 'Abrir la app (requiere iniciar sesión)',
      challenge: 'El reto',
      built: 'Lo que construí',
      architecture: 'Arquitectura',
      decisions: 'Decisiones clave',
      results: 'Resultados',
      stack: 'Tecnologías',
      screenshots: 'Capturas',
      privateNote: 'Proyecto de cliente bajo NDA: el código y la URL son privados.',
      ctaTitle: '¿Quieres saber más de este proyecto?',
      ctaText: 'Pregúntale al asistente con IA o escríbeme directamente.',
      otherProjects: 'Otros proyectos',
    },
    contact: {
      title: '¿Listo para colaborar?',
      text: 'Disponible para roles remotos con empresas de EE. UU. y Europa. Si tienes un proyecto interesante o buscas un ingeniero senior con experiencia real en desarrollo asistido por IA, hablemos.',
      emailMe: 'Escríbeme',
      copy: 'Copiar correo',
      copied: '¡Copiado!',
      linkedin: 'Conectar en LinkedIn',
      github: 'Ver mi código',
      bookCall: 'Agendar una llamada',
      downloadCv: 'Descargar CV (PDF)',
      form: {
        title: 'Envíame un mensaje',
        name: 'Nombre',
        email: 'Correo',
        company: 'Empresa (opcional)',
        message: 'Mensaje',
        send: 'Enviar mensaje',
        sending: 'Enviando…',
        success: '¡Gracias! Tu mensaje va en camino; te respondo en un día hábil.',
        error: 'Algo salió mal. Escríbeme directamente a',
        invalid: 'Completa tu nombre, un correo válido y un mensaje (10 caracteres o más).',
      },
    },
    chat: {
      open: 'Pregúntale a la IA sobre Alan',
      title: 'Pregunta sobre Alan',
      subtitle: 'Asistente con IA · responde solo con este sitio',
      greeting: '¡Hola! Soy un asistente con IA. Pregúntame lo que quieras sobre la experiencia, proyectos o habilidades de Alan.',
      placeholder: 'p. ej. ¿Ha trabajado con SAP?',
      send: 'Enviar',
      close: 'Cerrar chat',
      suggestions: [
        '¿Qué experiencia tiene en integraciones de e-commerce?',
        '¿Ha trabajado con SAP Business One?',
        '¿Cómo usa la IA en su trabajo?',
        '¿Puede trabajar en horario de EE. UU.?',
      ],
      error: 'El asistente no está disponible ahora. Puedes escribirle a Alan directamente a',
      disclaimer: 'Las respuestas de la IA pueden tener errores; confirma los detalles con Alan.',
    },
    footer: 'Desarrollado con Next.js · Tailwind CSS · Claude Code',
  },
};

export type Dictionary = (typeof dictionaries)['en'];

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
