// Utilidades de idioma y rutas. Espanol en `/`, ingles en `/en/`.
export type Lang = 'es' | 'en';

export const SITE = 'https://www.eclipxia.com';

export const otherLang = (l: Lang): Lang => (l === 'es' ? 'en' : 'es');
export const htmlLang = (l: Lang) => (l === 'es' ? 'es-EC' : 'en-US');
export const absUrl = (p: string) => (p.startsWith('http') ? p : SITE + p);

export type ServiceId = 'operating-brain' | 'private-brain' | 'agents' | 'assessment' | 'training' | 'platforms';
export const serviceIds: ServiceId[] = ['operating-brain', 'private-brain', 'agents', 'assessment', 'training', 'platforms'];

export const serviceSlugs: Record<ServiceId, Record<Lang, string>> = {
  'operating-brain': { es: 'cerebro-operativo-ia', en: 'ai-operating-brain' },
  'private-brain': { es: 'cerebro-corporativo-privado', en: 'private-ai-brain' },
  agents: { es: 'agentes-de-ia', en: 'ai-agents' },
  assessment: { es: 'diagnostico-de-ia', en: 'ai-assessment' },
  training: { es: 'capacitacion-en-ia', en: 'ai-training' },
  platforms: { es: 'plataformas-a-medida', en: 'custom-ai-platforms' },
};

export const paths = {
  home: (l: Lang) => (l === 'es' ? '/' : '/en/'),
  service: (l: Lang, id: ServiceId) =>
    l === 'es' ? `/servicios/${serviceSlugs[id].es}/` : `/en/services/${serviceSlugs[id].en}/`,
  about: (l: Lang) => (l === 'es' ? '/nosotros/' : '/en/about/'),
  blog: (l: Lang) => (l === 'es' ? '/blog/' : '/en/blog/'),
  post: (l: Lang, slug: string) => (l === 'es' ? `/blog/${slug}/` : `/en/blog/${slug}/`),
  cases: (l: Lang) => (l === 'es' ? '/casos/' : '/en/cases/'),
  caso: (l: Lang, slug: string) => (l === 'es' ? `/casos/${slug}/` : `/en/cases/${slug}/`),
};

export const PHONE_E164 = '+593985479274';
export const PHONE_DISPLAY = '+593 98 547 9274';
export const WHATSAPP_URLS: Record<Lang, string> = {
  es: 'https://wa.me/593985479274?text=Hola%20Eclipxia%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20IA.',
  en: 'https://wa.me/593985479274?text=Hi%20Eclipxia%2C%20I%27d%20like%20information%20about%20your%20AI%20services.',
};
export const MAILTO_ES = 'mailto:hola@eclipxia.com?subject=Consulta%20%E2%80%94%20Eclipxia';
export const MAILTO_EN = 'mailto:hola@eclipxia.com?subject=Inquiry%20%E2%80%94%20Eclipxia';
export const mailto = (l: Lang) => (l === 'es' ? MAILTO_ES : MAILTO_EN);

// Textos de interfaz compartidos (nav, footer, bloques comunes)
export const ui = {
  es: {
    home: 'Inicio',
    nav: { services: 'Servicios', cases: 'Casos', process: 'Proceso', about: 'Nosotros', blog: 'Blog', contact: 'Contactar', contactSection: 'Contacto' },
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    homeAria: 'Eclipxia inicio',
    langAria: 'Cambiar idioma',
    waAria: (p: string) => `Escríbenos por WhatsApp al ${p}`,
    footerTagline: 'Inteligencia artificial aplicada a los problemas reales de tu empresa.',
    footerLogoAlt: 'Eclipxia — Inteligencia artificial para empresas en Ecuador',
    footerBottom: 'Inteligencia artificial para empresas',
    address: 'Edificio Xima. Piso 2. Oficina 218.',
    addressCity: 'Samborondón, Ecuador.',
    whatsappLabel: 'WhatsApp',
    breadcrumb: 'Ruta',
  },
  en: {
    home: 'Home',
    nav: { services: 'Services', cases: 'Case studies', process: 'Process', about: 'About', blog: 'Blog', contact: 'Contact us', contactSection: 'Contact' },
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeAria: 'Eclipxia home',
    langAria: 'Switch language',
    waAria: (p: string) => `Message us on WhatsApp at ${p}`,
    footerTagline: 'Artificial intelligence applied to the real problems of your business.',
    footerLogoAlt: 'Eclipxia: AI consulting and engineering for business',
    footerBottom: 'AI for business',
    address: 'Edificio Xima. Floor 2. Office 218.',
    addressCity: 'Samborondón, Ecuador. Serving Miami and the US remotely.',
    whatsappLabel: 'WhatsApp',
    breadcrumb: 'Breadcrumb',
  },
} as const;
