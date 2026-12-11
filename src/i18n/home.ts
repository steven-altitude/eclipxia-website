// Contenido del home en espanol e ingles. Misma estructura en ambos idiomas.
import type { Lang, ServiceId } from './index';

interface Feature { id: ServiceId; num: string; title: string; promise: string; body: string; points: string[]; model: string }
interface Support { id: ServiceId; num: string; title: string; body: string; meta: string }
interface Pair { title: string; body: string }
interface Mod { title: string; body: string; result: string }

export interface HomeCopy {
  seoTitle: string;
  seoDescription: string;
  marquee: string[];
  scrollCue: string;
  hero: { pill: string; h1: string; sub: string; wa: string };
  manifesto: { eyebrow: string; statement: string; follow: string };
  services: {
    eyebrow: string; h2: string; note: string; flag: string; more: string;
    featured: Feature[]; supportEyebrow: string; support: Support[];
    ctaQ: string; ctaLink: string; mailSubject: string;
  };
  brain: {
    eyebrow: string; h2: string; note: string; modules: Mod[];
    price: string; time: string; steps: [string, string][]; own: string; cta: string; how: string;
  };
  security: { eyebrow: string; h2: string; note: string; items: Pair[] };
  cases: { eyebrow: string; h2: string; all: string; view: string };
  process: { eyebrow: string; h2: string; steps: { num: string; title: string; body: string }[] };
  why: { eyebrow: string; h2: string; items: Pair[] };
  about: { eyebrow: string; h2: string; lead: string; body: string; more: string };
  contact: { eyebrow: string; h2: string; p: string };
}

const es: HomeCopy = {
  seoTitle: 'Inteligencia Artificial para Empresas en Ecuador | Eclipxia',
  seoDescription:
    'Inteligencia artificial privada para empresas en Ecuador: una IA que conoce tus documentos y procesos, y agentes que automatizan tu operación, en tu propio servidor.',
  marquee: [
    'Cerebros corporativos privados',
    'Agentes de operaciones',
    'IA en tu propio servidor',
    'Auditoría de facturas',
    'Reportes en vivo',
    'Ingreso de personal',
    'Cerebro operativo IA',
  ],
  scrollCue: 'Desplaza',
  hero: {
    pill: 'Consultoría e ingeniería de IA · Ecuador',
    h1: 'Inteligencia artificial que mueve a tu empresa.',
    sub: 'Construimos IA privada que conoce los documentos, procesos y datos de tu empresa, y agentes que ejecutan el trabajo operativo por tu equipo. Instalada en tu infraestructura, con tu información protegida.',
    wa: 'Escríbenos por WhatsApp',
  },
  manifesto: {
    eyebrow: 'El planteamiento',
    statement: 'La mayoría de las empresas no necesita más software. Necesita que su información, sus procesos y su gente trabajen mejor.',
    follow: 'Eso es exactamente lo que construimos con inteligencia artificial: sistemas que se integran a tu operación y producen resultados medibles, no proyectos eternos.',
  },
  services: {
    eyebrow: 'Servicios',
    h2: 'IA privada que conoce tu empresa y trabaja en tu operación.',
    note: 'Dos servicios principales, diseñados para empresas que no pueden arriesgar su información.',
    flag: 'Servicio principal',
    more: 'Ver el servicio',
    featured: [
      {
        id: 'private-brain', num: '01', title: 'Cerebro corporativo privado',
        promise: 'Una IA que conoce tu empresa por dentro y vive en tu propio servidor.',
        body: 'Le cargamos tus manuales, procedimientos, políticas, contratos, catálogos y bases de datos. Tu equipo pregunta en lenguaje normal y recibe la respuesta correcta al instante, sin buscar entre carpetas ni depender de la persona que "sabe cómo es".',
        points: [
          'Responde con tus documentos y tus datos, no con información genérica de internet.',
          'Cada respuesta cita su fuente, para verificarla en un clic.',
          'Permisos por cargo: cada persona consulta solo lo que le corresponde.',
          'Se mantiene al día: lo actualizamos cada vez que cambia un proceso o un documento.',
        ],
        model: 'Implementación + mantenimiento mensual',
      },
      {
        id: 'agents', num: '02', title: 'Agentes de IA para tu operación',
        promise: 'IA que no solo responde: ejecuta procesos completos, de principio a fin.',
        body: 'Conectamos el razonamiento de la IA con tus sistemas (ERP, CRM, correo, hojas de cálculo) para que los procesos administrativos de varios pasos avancen solos y tu equipo deje de perder horas en trabajo repetitivo.',
        points: [
          'Auditoría de facturas: cruza cada factura con la orden de compra y marca lo que no cuadra.',
          'Ingreso de personal: documentos, accesos e inducción, con seguimiento automático.',
          'Reportes en vivo: gerencia pregunta y recibe el informe con datos del día.',
        ],
        model: 'Implementación + mantenimiento mensual',
      },
    ],
    supportEyebrow: 'También hacemos',
    support: [
      { id: 'assessment', num: '03', title: 'Diagnóstico de IA', body: 'Analizamos tus procesos y te decimos dónde la IA ahorra más tiempo y dinero, con un plan priorizado. Es el punto de partida recomendado.', meta: 'Entregamos · Casos de uso priorizados · Hoja de ruta' },
      { id: 'training', num: '04', title: 'Capacitación de equipos', body: 'Entrenamos a tu equipo para usar IA en su trabajo real, con criterio y sin exponer la información de la empresa.', meta: 'Entregamos · Talleres prácticos · Guías internas' },
      { id: 'platforms', num: '05', title: 'Plataformas a medida', body: 'Cuando la herramienta que necesitas no existe, la construimos: portales y paneles internos con IA integrada desde el primer día.', meta: 'Entregamos · Portales · Paneles internos' },
    ],
    ctaQ: '¿No sabes por dónde empezar?',
    ctaLink: 'Solicita un diagnóstico',
    mailSubject: 'Diagn%C3%B3stico%20%E2%80%94%20Eclipxia',
  },
  brain: {
    eyebrow: 'Producto de entrada · Cerebro operativo IA',
    h2: 'La IA que ya pagas, trabajando como tu mejor empleado.',
    note: 'Ordenamos el conocimiento de tu negocio (marca, clientes y procesos) dentro del SharePoint, OneDrive o Google Drive que ya tienes, para que Copilot, ChatGPT, Claude o Gemini respondan con tu criterio. Sin instalar sistemas nuevos y sin amarrarte a ningún proveedor.',
    modules: [
      { title: 'Marca y propuestas', body: 'Logos, colores, fotos, tono de voz, plantillas y propuestas ganadoras.', result: 'Propuestas y presentaciones en marca en minutos.' },
      { title: 'Clientes y cuentas', body: 'Ficha por cliente, historial, acuerdos y reuniones.', result: '"¿Qué le prometimos a este cliente?" respondido al instante.' },
      { title: 'Procesos y manuales', body: 'Procedimientos, políticas y manuales técnicos.', result: 'Inducción rápida y consultas sin interrumpir al jefe.' },
      { title: 'Dirección', body: 'Indicadores, decisiones y reportes.', result: 'Resúmenes ejecutivos bajo demanda.' },
    ],
    price: 'Desde USD 1.500',
    time: 'Lista en 2 a 4 semanas · Por módulos',
    steps: [
      ['Diagnóstico', 'Qué preguntas se hacen a diario, qué documentos existen y quién debe ver qué.'],
      ['Construcción', 'La IA clasifica tu material y diseñamos las carpetas, los mapas y las recetas.'],
      ['Capacitación', 'Una sesión práctica por área, con casos reales de tu empresa.'],
      ['Curaduría mensual', 'Opcional: mantenemos la carpeta ordenada y sumamos módulos.'],
    ],
    own: 'Tu conocimiento queda en tu nube, no en nuestra plataforma ni en la de ningún proveedor de IA.',
    cta: 'Quiero mi Cerebro operativo IA',
    how: 'Cómo funciona',
  },
  security: {
    eyebrow: 'Seguridad y privacidad',
    h2: 'Tu información no sale de tu empresa.',
    note: 'La primera pregunta de toda gerencia es dónde terminan sus datos. Diseñamos cada solución para que la respuesta sea simple: en tu casa.',
    items: [
      { title: 'En tu propio servidor', body: 'Instalamos la solución en tu nube o en un servidor privado dedicado. Tú decides dónde viven los datos.' },
      { title: 'No entrena IA pública', body: 'Tus documentos y conversaciones no se usan para entrenar modelos de terceros. Siguen siendo tuyos.' },
      { title: 'Acceso por cargo', body: 'Cada usuario consulta solo la información que su rol le permite. Lo confidencial se queda confidencial.' },
      { title: 'Todo queda registrado', body: 'Cada consulta y cada acción de un agente deja rastro: sabes quién preguntó qué y qué hizo la IA.' },
    ],
  },
  cases: { eyebrow: 'Casos de éxito', h2: 'IA que ya está trabajando en empresas reales.', all: 'Ver todos los casos', view: 'Ver el caso' },
  process: {
    eyebrow: 'Cómo trabajamos',
    h2: 'Un proceso claro, sin promesas vacías.',
    steps: [
      { num: '01', title: 'Diagnóstico', body: 'Entendemos tu operación e identificamos dónde la IA genera mayor retorno.' },
      { num: '02', title: 'Diseño', body: 'Definimos la solución, su alcance y los indicadores con los que mediremos el éxito.' },
      { num: '03', title: 'Implementación', body: 'Instalamos la solución en tu infraestructura y la conectamos con tus sistemas y tus equipos.' },
      { num: '04', title: 'Mantenimiento', body: 'Actualizamos su conocimiento, medimos, ajustamos y escalamos lo que funciona.' },
    ],
  },
  why: {
    eyebrow: 'Por qué Eclipxia',
    h2: 'El impacto de un equipo de IA, sin el costo de construirlo.',
    items: [
      { title: 'Velocidad', body: 'Entregamos en semanas lo que un equipo interno tardaría meses en montar.' },
      { title: 'Costo', body: 'Resultados de nivel corporativo a una fracción de contratar y mantener el talento internamente.' },
      { title: 'Enfoque en el negocio', body: 'Hablamos de procesos y resultados, no de tecnología. La IA es el medio, nunca el fin.' },
      { title: 'Ya funciona en empresas reales', body: 'Nuestros sistemas están en producción en empresas de Ecuador. Puedes ver los casos.' },
    ],
  },
  about: {
    eyebrow: 'Nosotros',
    h2: 'La IA dejó de ser una promesa. Es una ventaja operativa.',
    lead: 'Eclipxia nace de una convicción: la inteligencia artificial se convirtió en una ventaja concreta, y la mayoría de las empresas en Ecuador todavía no sabe cómo capturarla.',
    body: 'Cerramos esa brecha. Combinamos consultoría, ingeniería y formación para que la IA deje de ser un experimento aislado y se vuelva parte de cómo opera tu empresa — con resultados que puedes medir.',
    more: 'Conoce a Eclipxia',
  },
  contact: {
    eyebrow: 'Contacto',
    h2: 'Hablemos de tu empresa.',
    p: 'Cuéntanos qué proceso quieres mejorar y te respondemos con una propuesta concreta.',
  },
};

const en: HomeCopy = {
  seoTitle: 'AI Operating System for Business | AI Consulting in Miami & the US | Eclipxia',
  seoDescription:
    'Eclipxia builds an AI operating system for your business: private AI that knows your documents and processes, plus agents that run operations. AI consulting for Miami and the US, delivered remotely.',
  marquee: [
    'Private AI Brains',
    'Operations agents',
    'AI on your own server',
    'Invoice audits',
    'Live reporting',
    'Employee onboarding',
    'AI Operating Brain',
  ],
  scrollCue: 'Scroll',
  hero: {
    pill: 'AI consulting and engineering · Serving Miami and the US',
    h1: 'The AI operating system for your business.',
    sub: 'We build private AI that knows your company\'s documents, processes and data, plus agents that run the operational work for your team. Installed on your infrastructure, with your information protected. We work remotely with small and mid-sized businesses in Miami and across the US.',
    wa: 'Message us on WhatsApp',
  },
  manifesto: {
    eyebrow: 'Our take',
    statement: 'Most companies don\'t need more software. They need their information, their processes and their people to work better.',
    follow: 'That is exactly what we build with artificial intelligence: systems that plug into your operation and deliver measurable results, not never-ending projects.',
  },
  services: {
    eyebrow: 'Services',
    h2: 'Private AI that knows your business and works inside your operations.',
    note: 'Two core services, designed for companies that can\'t put their information at risk.',
    flag: 'Core service',
    more: 'Learn more',
    featured: [
      {
        id: 'private-brain', num: '01', title: 'Private AI Brain',
        promise: 'An AI that knows your company inside out and lives on your own server.',
        body: 'We load your manuals, procedures, policies, contracts, catalogs and databases. Your team asks in plain language and gets the right answer instantly, with no digging through folders and no waiting on the one person who "just knows how it works."',
        points: [
          'Answers come from your documents and your data, not generic internet information.',
          'Every answer cites its source, so you can verify it in one click.',
          'Role-based permissions: each person sees only what their job allows.',
          'Stays current: we update it whenever a process or a document changes.',
        ],
        model: 'Implementation + monthly maintenance',
      },
      {
        id: 'agents', num: '02', title: 'AI Agents for Operations',
        promise: 'AI that doesn\'t just answer: it runs entire processes, start to finish.',
        body: 'We connect AI reasoning to your systems (ERP, CRM, email, spreadsheets) so multi-step back-office processes move forward on their own and your team stops losing hours to repetitive work.',
        points: [
          'Invoice audits: matches every invoice against its purchase order and flags what doesn\'t add up.',
          'Employee onboarding: paperwork, access and orientation, with automatic follow-up.',
          'Live reporting: leadership asks a question and gets the report with today\'s data.',
        ],
        model: 'Implementation + monthly maintenance',
      },
    ],
    supportEyebrow: 'We also do',
    support: [
      { id: 'assessment', num: '03', title: 'AI Assessment', body: 'We analyze your processes and tell you where AI saves the most time and money, with a prioritized plan. It is the recommended starting point.', meta: 'You get · Prioritized use cases · Roadmap' },
      { id: 'training', num: '04', title: 'AI Team Training', body: 'We train your team to use AI in their real work, with good judgment and without exposing company information.', meta: 'You get · Hands-on workshops · Internal guides' },
      { id: 'platforms', num: '05', title: 'Custom AI Platforms', body: 'When the tool you need doesn\'t exist, we build it: internal portals and dashboards with AI built in from day one.', meta: 'You get · Portals · Internal dashboards' },
    ],
    ctaQ: 'Not sure where to start?',
    ctaLink: 'Request an AI assessment',
    mailSubject: 'AI%20Assessment%20%E2%80%94%20Eclipxia',
  },
  brain: {
    eyebrow: 'Entry product · AI Operating Brain',
    h2: 'The AI you already pay for, working like your best employee.',
    note: 'An AI operating system for your business. We organize what your company knows (brand, clients and processes) inside the SharePoint, OneDrive or Google Drive you already use, so Copilot, ChatGPT, Claude or Gemini answer with your judgment. No new systems to install and no vendor lock-in.',
    modules: [
      { title: 'Brand and proposals', body: 'Logos, colors, photos, tone of voice, templates and winning proposals.', result: 'On-brand proposals and decks in minutes.' },
      { title: 'Clients and accounts', body: 'A profile per client, history, agreements and meetings.', result: '"What did we promise this client?" answered instantly.' },
      { title: 'Processes and manuals', body: 'Procedures, policies and technical manuals.', result: 'Faster onboarding and answers without interrupting the boss.' },
      { title: 'Leadership', body: 'KPIs, decisions and reports.', result: 'Executive summaries on demand.' },
    ],
    price: 'From $1,500',
    time: 'Ready in 2 to 4 weeks · Built in modules',
    steps: [
      ['Assessment', 'Which questions get asked every day, which documents exist and who should see what.'],
      ['Build', 'AI classifies your material and we design the folders, maps and task recipes.'],
      ['Training', 'A hands-on session for each team, using real cases from your company.'],
      ['Monthly curation', 'Optional: we keep the folder tidy and add modules.'],
    ],
    own: 'Your knowledge lives in your cloud, not on our platform or any AI vendor\'s.',
    cta: 'I want my AI Operating Brain',
    how: 'How it works',
  },
  security: {
    eyebrow: 'Security and privacy',
    h2: 'Your information stays inside your company.',
    note: 'The first question every leadership team asks is where their data ends up. We design every solution so the answer is simple: at home.',
    items: [
      { title: 'On your own server', body: 'We install the solution in your cloud or on a dedicated private server. You decide where your data lives.' },
      { title: 'Never trains public AI', body: 'Your documents and conversations are never used to train third-party models. They stay yours.' },
      { title: 'Role-based access', body: 'Each user sees only the information their role allows. Confidential stays confidential.' },
      { title: 'Everything is logged', body: 'Every query and every agent action leaves a trail: you know who asked what and what the AI did.' },
    ],
  },
  cases: { eyebrow: 'Case studies', h2: 'AI already at work in real companies.', all: 'See all case studies', view: 'View the case' },
  process: {
    eyebrow: 'How we work',
    h2: 'A clear process, no empty promises.',
    steps: [
      { num: '01', title: 'Assessment', body: 'We learn your operation and pinpoint where AI delivers the highest return.' },
      { num: '02', title: 'Design', body: 'We define the solution, its scope and the metrics we will use to measure success.' },
      { num: '03', title: 'Implementation', body: 'We install the solution on your infrastructure and connect it to your systems and your teams.' },
      { num: '04', title: 'Maintenance', body: 'We keep its knowledge current, measure, tune and scale what works.' },
    ],
  },
  why: {
    eyebrow: 'Why Eclipxia',
    h2: 'The impact of an AI team, without the cost of building one.',
    items: [
      { title: 'Speed', body: 'We deliver in weeks what an internal team would take months to stand up.' },
      { title: 'Cost', body: 'Enterprise-grade results at a fraction of what it costs to hire and keep that talent in-house.' },
      { title: 'Business-first', body: 'We talk about processes and results, not technology. AI is the means, never the end.' },
      { title: 'Already working in real companies', body: 'Our systems are in production at real companies. Read the case studies.' },
    ],
  },
  about: {
    eyebrow: 'About us',
    h2: 'AI stopped being a promise. It is an operating advantage.',
    lead: 'Eclipxia was built on one conviction: artificial intelligence has become a concrete advantage, and most companies still don\'t know how to capture it.',
    body: 'We close that gap. We combine consulting, engineering and training so AI stops being an isolated experiment and becomes part of how your company runs, with results you can measure.',
    more: 'Learn more about Eclipxia',
  },
  contact: {
    eyebrow: 'Contact',
    h2: 'Let\'s talk about your business.',
    p: 'Tell us which process you want to improve and we will get back to you with a concrete proposal.',
  },
};

export const homeCopy: Record<Lang, HomeCopy> = { es, en };
