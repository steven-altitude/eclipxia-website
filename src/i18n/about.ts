// Contenido de Nosotros / About. Solo la empresa: sin nombre de fundador, sin cifras inventadas.
import type { Lang } from './index';

export interface AboutCopy {
  seoTitle: string; seoDescription: string;
  eyebrow: string; h1: string; lede: string;
  storyEyebrow: string; storyH2: string; story: string[];
  howEyebrow: string; howH2: string; how: { title: string; body: string }[];
  clientsEyebrow: string; clientsH2: string; clientsLede: string;
  clients: { name: string; what: string }[];
  casesLink: string;
  ctaQ: string; ctaP: string; ctaBtn: string;
  breadcrumb: string;
}

export const aboutCopy: Record<Lang, AboutCopy> = {
  es: {
    seoTitle: 'Nosotros: consultora de IA para empresas | Eclipxia',
    seoDescription: 'Eclipxia es una consultora de inteligencia artificial liderada por un especialista en Machine Learning, con 10 años de experiencia en tecnología en Latinoamérica.',
    eyebrow: 'Nosotros',
    h1: 'Una consultora de IA para empresas, liderada por un especialista en Machine Learning.',
    lede: 'Eclipxia es una consultora de inteligencia artificial con sede en Ecuador. Nuestro equipo está liderado por un especialista en Machine Learning y suma 10 años de experiencia en tecnología en Latinoamérica.',
    storyEyebrow: 'Nuestra historia',
    storyH2: 'La IA dejó de ser una promesa. Es una ventaja operativa.',
    story: [
      'Eclipxia nace de una convicción: la inteligencia artificial se convirtió en una ventaja concreta, y la mayoría de las empresas todavía no sabe cómo capturarla. Muchas la usan de forma suelta, con cuentas personales y sin método, y otras no se animan a empezar por miedo a exponer su información.',
      'Cerramos esa brecha. Combinamos consultoría, ingeniería y formación para que la IA deje de ser un experimento aislado y se vuelva parte de cómo opera tu empresa, con resultados que puedes medir.',
      'Trabajamos desde Ecuador y atendemos de forma remota a empresas de Latinoamérica, Miami y todo Estados Unidos.',
    ],
    howEyebrow: 'Cómo trabajamos',
    howH2: 'Procesos y resultados primero. La tecnología es el medio.',
    how: [
      { title: 'Negocio primero', body: 'Hablamos de procesos y resultados, no de tecnología. La IA es el medio, nunca el fin.' },
      { title: 'Privacidad por diseño', body: 'Tu información se queda en tu infraestructura, no entrena IA pública y cada persona ve solo lo que su cargo permite.' },
      { title: 'Entregas en semanas', body: 'Construimos con agentes de IA de ingeniería: entregamos en semanas lo que un equipo interno tardaría meses en montar.' },
      { title: 'Medible', body: 'Definimos desde el inicio los indicadores con los que se mide el éxito, y ajustamos con datos.' },
    ],
    clientsEyebrow: 'Clientes',
    clientsH2: 'Empresas y organizaciones que ya trabajan con nosotros.',
    clientsLede: 'Trabajamos con pymes y empresas medianas. Algunos de los proyectos que podemos mostrar:',
    clients: [
      { name: 'Rocnarf', what: 'Cerebro corporativo (en curso) · Capacitación en IA' },
      { name: 'Agripalmec', what: 'Plataforma de datos con IA' },
      { name: 'Morat', what: 'Plataforma para la gira' },
      { name: 'EscuelaSM', what: 'Asistente de IA y sistema académico' },
      { name: 'Altitude', what: 'Cerebro corporativo y plataforma interna' },
      { name: 'The Alumni Sponsorship', what: 'Plataforma de comunidad' },
    ],
    casesLink: 'Ver los casos de éxito',
    ctaQ: '¿Hablamos de tu empresa?',
    ctaP: 'Cuéntanos qué proceso quieres mejorar y te decimos, en una conversación, si la IA lo resuelve y por dónde empezar.',
    ctaBtn: 'Escríbenos por WhatsApp',
    breadcrumb: 'Nosotros',
  },
  en: {
    seoTitle: 'About Eclipxia: AI Consulting Firm for Business | Eclipxia',
    seoDescription: 'Eclipxia is an AI consulting firm led by a machine learning specialist, with 10 years of technology experience in Latin America. We serve Miami and the US remotely.',
    eyebrow: 'About us',
    h1: 'An AI consulting firm for business, led by a machine learning specialist.',
    lede: 'Eclipxia is an artificial intelligence consultancy based in Ecuador. Our team is led by a machine learning specialist and brings 10 years of technology experience in Latin America.',
    storyEyebrow: 'Our story',
    storyH2: 'AI stopped being a promise. It is an operating advantage.',
    story: [
      'Eclipxia was built on one conviction: artificial intelligence has become a concrete advantage, and most companies still do not know how to capture it. Many use it in scattered ways, through personal accounts and with no method. Others hold back for fear of exposing their information.',
      'We close that gap. We combine consulting, engineering and training so AI stops being an isolated experiment and becomes part of how your company runs, with results you can measure.',
      'We work out of Ecuador and serve companies across Latin America, in Miami and throughout the United States, remotely.',
    ],
    howEyebrow: 'How we work',
    howH2: 'Processes and results first. Technology is the means.',
    how: [
      { title: 'Business first', body: 'We talk about processes and results, not technology. AI is the means, never the end.' },
      { title: 'Privacy by design', body: 'Your information stays on your infrastructure, never trains public AI, and each person sees only what their role allows.' },
      { title: 'Delivered in weeks', body: 'We build with AI engineering agents: we deliver in weeks what an internal team would take months to stand up.' },
      { title: 'Measurable', body: 'We set the success metrics up front and tune with data.' },
    ],
    clientsEyebrow: 'Clients',
    clientsH2: 'Companies and organizations already working with us.',
    clientsLede: 'We work with small and mid-sized businesses. A few of the projects we can show:',
    clients: [
      { name: 'Rocnarf', what: 'AI corporate brain (in progress) · AI training' },
      { name: 'Agripalmec', what: 'Data platform with AI' },
      { name: 'Morat', what: 'Tour fan platform' },
      { name: 'EscuelaSM', what: 'AI assistant and academic system' },
      { name: 'Altitude', what: 'Corporate brain and internal platform' },
      { name: 'The Alumni Sponsorship', what: 'Community platform' },
    ],
    casesLink: 'See the case studies',
    ctaQ: "Let's talk about your business.",
    ctaP: 'Tell us which process you want to improve and we will tell you, in one conversation, whether AI can solve it and where to start.',
    ctaBtn: 'Message us on WhatsApp',
    breadcrumb: 'About',
  },
};
