// Contenido de las paginas de servicio (ES y EN). La plantilla esta en
// src/components/ServicePage.astro. Precio publico solo en el Cerebro operativo IA
// (ES y EN); los demas servicios van como cotizacion a medida.
import type { Lang, ServiceId } from './index';

export interface Pair { title: string; body: string }
export interface FAQ { q: string; a: string }
export interface ServiceCopy {
  name: string;
  /** Resumen corto: tarjetas y JSON-LD */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  /** Etiqueta visible en el hero (precio en ES; en EN nunca un precio) */
  price: string;
  problemTitle: string;
  problem: string[];
  includes: Pair[];
  steps: Pair[];
  audience: string[];
  faqs: FAQ[];
  /** Slug (ES) del caso relacionado */
  caseEs: string;
  /** Slug (ES) de un articulo relacionado del blog */
  blogEs?: string;
  /** Rango de precio para Offer en JSON-LD (solo Cerebro operativo IA) */
  offer?: { low: number; high: number };
}

export interface ServiceLabels {
  problem: string; includes: string; steps: string; audience: string; faq: string; related: string;
  relatedRead: string; viewCase: string; allCases: string; cta: string; ctaP: string; ctaBtn: string;
  heroBtn: string; others: string; serviceOf: string;
}

export const serviceLabels: Record<Lang, ServiceLabels> = {
  es: {
    problem: 'El problema', includes: 'Qué incluye', steps: 'Cómo funciona', audience: 'Para quién es',
    faq: 'Preguntas frecuentes', related: 'Caso relacionado', relatedRead: 'Para leer más', viewCase: 'Ver el caso',
    allCases: 'Ver todos los casos', cta: '¿Hablamos de tu empresa?',
    ctaP: 'Cuéntanos tu proceso y te decimos, en una conversación, si encaja y por dónde empezar.',
    ctaBtn: 'Escríbenos por WhatsApp', heroBtn: 'Escríbenos por WhatsApp', others: 'Otros servicios', serviceOf: 'Servicio',
  },
  en: {
    problem: 'The problem', includes: "What's included", steps: 'How it works', audience: "Who it's for",
    faq: 'Frequently asked questions', related: 'Related case study', relatedRead: 'Keep reading', viewCase: 'View the case',
    allCases: 'See all case studies', cta: "Let's talk about your business.",
    ctaP: 'Tell us about your process and we will tell you, in one conversation, whether it is a fit and where to start.',
    ctaBtn: 'Message us on WhatsApp', heroBtn: 'Message us on WhatsApp', others: 'Other services', serviceOf: 'Service',
  },
};

const es: Record<ServiceId, ServiceCopy> = {
  'operating-brain': {
    name: 'Cerebro operativo IA',
    summary: 'Ordenamos el conocimiento de tu empresa en el SharePoint, OneDrive o Google Drive que ya tienes para que Copilot, ChatGPT, Claude o Gemini trabajen con tu marca, tus clientes y tus procesos.',
    seoTitle: 'Cerebro operativo IA: la IA que conoce tu empresa | Eclipxia',
    seoDescription: 'El Cerebro operativo IA ordena el conocimiento de tu empresa en SharePoint, OneDrive o Drive para que Copilot, ChatGPT o Claude trabajen con tu criterio. Desde USD 1.500.',
    eyebrow: 'Servicio · Producto de entrada',
    h1: 'Cerebro operativo IA: la IA que ya pagas, trabajando con el criterio de tu empresa.',
    lede: 'Ordenamos tu marca, tus clientes y tus procesos dentro del SharePoint, OneDrive o Google Drive que ya usas, para que Copilot, ChatGPT, Claude o Gemini respondan como lo haría tu mejor empleado. Sin sistemas nuevos y sin amarrarte a ningún proveedor.',
    price: 'Desde USD 1.500 · Lista en 2 a 4 semanas',
    problemTitle: 'Tu equipo ya usa IA. El problema es que no conoce tu empresa.',
    problem: [
      'Cada persona usa la inteligencia artificial a su manera: uno pega un párrafo del manual, otro pide una propuesta sin contexto y un tercero recibe un texto genérico que no suena a tu empresa. La IA no está fallando: simplemente no sabe nada de tu negocio.',
      'Mientras tanto, lo importante vive en correos, chats, PDFs sueltos y en la cabeza de dos o tres personas. Y las soluciones de "agentes a medida" suelen ser caras, frágiles y te amarran a un proveedor.',
      'La mayoría de las empresas no necesita más plataformas. Necesita que su información esté ordenada y que la IA sepa dónde buscar.',
    ],
    includes: [
      { title: 'Carpetas por tema', body: 'Marca, clientes, procesos y dirección, cada una con sus documentos limpios y actualizados, dentro de tu propia nube.' },
      { title: 'Un archivo mapa en cada carpeta', body: 'Un documento corto que le explica a la IA qué hay ahí, cuándo usarlo y qué reglas seguir. Como el índice de un manual, pero escrito para que la IA lo entienda.' },
      { title: 'Recetas de tareas frecuentes', body: 'Entre 5 y 10 instrucciones listas por módulo para lo que tu equipo hace todos los días, como armar una propuesta o resumir la cuenta de un cliente.' },
      { title: 'Permisos por área', body: 'Nunca es una sola carpeta con todo: se separa por área y usa los permisos nativos de SharePoint o Drive. Cada persona, y su IA, ve solo lo que su cargo permite.' },
    ],
    steps: [
      { title: 'Diagnóstico', body: 'Entrevistas para entender qué preguntas se hacen a diario, qué documentos existen y quién debe ver qué.' },
      { title: 'Construcción', body: 'La IA extrae y clasifica tu material existente y nosotros diseñamos la estructura, los mapas y las recetas.' },
      { title: 'Capacitación', body: 'Una sesión práctica por área, con casos reales de tu empresa.' },
      { title: 'Curaduría mensual', body: 'Opcional: mantenemos la carpeta limpia, sumamos módulos y medimos el uso.' },
    ],
    audience: [
      'Equipos de 5 a 50 personas que ya usan Copilot, ChatGPT, Claude o Gemini.',
      'Agencias, consultoras, escuelas y empresas de servicios que manejan muchos clientes.',
      'Gerencias que quieren que todo el equipo trabaje con los mismos recursos y las mismas reglas.',
      'Empresas que no quieren instalar servidores ni depender de un solo proveedor de IA.',
    ],
    faqs: [
      { q: '¿Qué es el Cerebro operativo IA?', a: 'Es una estructura de carpetas diseñada para que una IA pueda leerla y usarla: carpetas por tema, un archivo mapa en cada una y recetas de tareas frecuentes. En lugar de copiar y pegar contexto en cada conversación, la IA va a buscar la información a la carpeta.' },
      { q: '¿Cuánto cuesta?', a: 'Entre USD 1.500 y USD 3.500, según el número de módulos y el volumen de material a ordenar. La curaduría mensual es opcional y se cotiza aparte. No hay licencias ni servidores adicionales: funciona con la IA que tu empresa ya paga.' },
      { q: '¿Con qué herramientas de IA funciona?', a: 'Con Copilot de Microsoft 365, ChatGPT, Claude y Gemini, que ya pueden leer carpetas de SharePoint, OneDrive o Google Drive. La misma carpeta sirve para cualquiera: si mañana cambias de herramienta, el conocimiento se queda.' },
      { q: '¿Mi información sale de mi empresa?', a: 'No. El conocimiento vive en tu SharePoint, OneDrive o Google Drive, con los permisos que ya tienes. No queda en nuestra plataforma ni en la de ningún proveedor de IA.' },
      { q: '¿Cuánto tarda?', a: 'Un proyecto típico toma de 2 a 4 semanas. La forma más rápida de verlo funcionar es empezar con un solo módulo, normalmente el de marca y propuestas o el de clientes.' },
      { q: '¿En qué se diferencia del Cerebro corporativo privado?', a: 'El Cerebro operativo IA no necesita infraestructura nueva y es ideal para equipos pequeños y medianos. El Cerebro corporativo privado es una plataforma instalada en tu servidor, pensada para empresas con mucha documentación y más usuarios. Muchas empresas empiezan por el primero.' },
    ],
    caseEs: 'cerebro-corporativo-altitude',
    blogEs: 'cerebro-operativo-ia',
    offer: { low: 1500, high: 3500 },
  },
  'private-brain': {
    name: 'Cerebro corporativo privado',
    summary: 'IA que conoce los documentos, procedimientos y datos de tu empresa, instalada en tu propio servidor, con permisos por cargo y fuentes citadas.',
    seoTitle: 'Cerebro corporativo privado: IA con tus documentos | Eclipxia',
    seoDescription: 'Un asistente de IA privado que responde con los documentos de tu empresa, cita la fuente y vive en tu propio servidor. Permisos por cargo. Cotización a medida.',
    eyebrow: 'Servicio principal',
    h1: 'Cerebro corporativo privado: una IA que conoce tu empresa y vive en tu servidor.',
    lede: 'Le cargamos tus manuales, políticas, contratos, catálogos y bases de datos. Tu equipo pregunta en lenguaje normal y recibe la respuesta correcta al instante, con la fuente citada, sin que tu información salga de tu infraestructura.',
    price: 'Cotización a medida',
    problemTitle: 'Tu conocimiento está disperso y tu información se filtra a cuentas personales.',
    problem: [
      'Los manuales, las políticas y los contratos están repartidos entre carpetas, correos y la cabeza de pocas personas. Cada consulta interrumpe a quien "sabe cómo es".',
      'Y tu equipo ya usa IA: muchas veces con cuentas personales, subiendo contratos, cifras y estrategias que la empresa no ve ni controla.',
      'Pagar una licencia por usuario para toda la plantilla escala mal, y las herramientas genéricas no conocen tus procesos ni citan de dónde sacan cada respuesta.',
    ],
    includes: [
      { title: 'Respuestas con tus documentos', body: 'Carga de PDF, Word, Excel, PowerPoint y escaneados. Responde con tu información, no con datos genéricos de internet.' },
      { title: 'Cada respuesta cita su fuente', body: 'Muestra de qué documento y sección salió, con un clic al fragmento. Si no hay información suficiente, lo dice en vez de inventar.' },
      { title: 'Cerebros por departamento', body: 'Legal, RR.HH., Operaciones o Finanzas, cada uno con su conocimiento, sus instrucciones y su acceso.' },
      { title: 'Usuarios, roles y login corporativo', body: 'Permisos por cargo, acceso con Google Workspace o Microsoft, y baja inmediata cuando alguien deja la empresa.' },
      { title: 'En tu propia infraestructura', body: 'Instalado en tu nube o en un servidor privado dedicado. Los documentos, el índice, los registros y los respaldos son tuyos.' },
      { title: 'Registro y control de consumo', body: 'Sabes quién preguntó qué, qué fuentes se usaron y cuánto se consumió, con límites por usuario, área y empresa.' },
    ],
    steps: [
      { title: 'Diagnóstico y prototipo', body: 'Revisamos la seguridad de tus datos y armamos un prototipo funcionando con tus documentos críticos.' },
      { title: 'Implementación', body: 'Despliegue en tu infraestructura, login corporativo y los primeros cerebros departamentales.' },
      { title: 'Adopción', body: 'Capacitamos a tu equipo para usarlo bien desde el primer día, con casos reales de tu empresa.' },
      { title: 'Mantenimiento mensual', body: 'Monitoreo, actualización del conocimiento, optimización del consumo y mejoras guiadas por las respuestas que tu equipo califica.' },
    ],
    audience: [
      'Empresas con mucha documentación: contratos, normativa, manuales y procedimientos.',
      'Organizaciones con decenas o cientos de usuarios que necesitan respuestas consistentes.',
      'Sectores sensibles (salud, farmacéutico, legal, financiero) donde la información no puede salir.',
      'Gerencias que quieren dejar de depender de la persona que "sabe dónde está todo".',
    ],
    faqs: [
      { q: '¿Qué es un cerebro corporativo privado?', a: 'Es un asistente de IA, tipo ChatGPT, conectado a los documentos y datos de tu empresa e instalado en tu propia infraestructura. Responde con tu información, cita la fuente y respeta los permisos de cada cargo.' },
      { q: '¿Mi información se usa para entrenar IA pública?', a: 'No. Usamos conexiones empresariales directas con retención cero: el proveedor del modelo no guarda ni entrena con tus datos. Al modelo solo viajan la pregunta y los fragmentos necesarios, nunca tus documentos completos.' },
      { q: '¿Cómo evita que la IA invente respuestas?', a: 'Responde solo con lo recuperado de tus documentos, cita su origen y, si no hay información suficiente, lo dice. Antes de salir a producción lo evaluamos con preguntas reales de tu equipo y sus respuestas correctas.' },
      { q: '¿Cada área ve solo lo suyo?', a: 'Sí. Los cerebros se separan por área y cada grupo ve únicamente los suyos. Un analista no puede consultar los documentos de Gerencia, y si una cuenta corporativa se desactiva, el acceso se pierde al instante.' },
      { q: '¿Cuánto cuesta y cuánto tarda?', a: 'Se cotiza a medida, porque depende del volumen de documentos, el número de áreas y las integraciones. Un proyecto típico toma de 1 a 3 meses. Escríbenos y te damos una propuesta concreta.' },
      { q: '¿Han hecho algo así?', a: 'Sí. Construimos el cerebro corporativo de una agencia de marketing con siete agentes especializados y hoy estamos construyendo el cerebro corporativo de Rocnarf, un laboratorio farmacéutico (proyecto en curso).' },
    ],
    caseEs: 'cerebro-corporativo-altitude',
    blogEs: 'asistente-de-ia-con-documentos-de-la-empresa',
  },
  agents: {
    name: 'Agentes de IA para tu operación',
    summary: 'Agentes que ejecutan procesos administrativos de varios pasos conectados a tus sistemas: auditoría de facturas, ingreso de personal y reportes en vivo.',
    seoTitle: 'Agentes de IA para empresas: automatiza tu operación | Eclipxia',
    seoDescription: 'Agentes de IA que ejecutan procesos completos conectados a tu ERP, CRM y correo: auditoría de facturas, ingreso de personal y reportes. Cotización a medida.',
    eyebrow: 'Servicio principal',
    h1: 'Agentes de IA para empresas: procesos que avanzan solos, de principio a fin.',
    lede: 'Un agente de IA no solo responde: consulta la información de tu empresa, usa tus herramientas y completa la tarea. Conectamos el razonamiento de la IA con tu ERP, CRM, correo y hojas de cálculo para que tu equipo deje de perder horas en trabajo repetitivo.',
    price: 'Cotización a medida',
    problemTitle: 'Tu equipo pierde horas moviendo información de un sistema a otro.',
    problem: [
      'Cotizaciones armadas a mano, reportes copiados cada semana a una hoja de cálculo, facturas revisadas una por una, datos digitados de un correo a un sistema. Es trabajo repetitivo que depende de buscar información y moverla entre herramientas.',
      'Un chatbot tradicional no lo resuelve: conversa, pero no ejecuta. El trabajo real está detrás de la conversación y hoy lo hace una persona a mano.',
    ],
    includes: [
      { title: 'Auditoría de facturas', body: 'Cruza cada factura con su orden de compra y marca lo que no cuadra, para que tu equipo revise excepciones y no digite.' },
      { title: 'Ingreso de personal', body: 'Documentos, accesos e inducción de cada nuevo ingreso, con seguimiento automático de lo que falta.' },
      { title: 'Reportes en vivo', body: 'Gerencia pregunta en lenguaje normal y recibe el informe con los datos del día, sin esperar a que alguien lo arme.' },
      { title: 'Cotizaciones y atención a clientes', body: 'Borradores de cotización con tus reglas de precio y respuestas a consultas frecuentes con información real de la empresa, pasando a una persona lo que lo requiere.' },
      { title: 'Conexión a tus sistemas', body: 'ERP, CRM, correo y hojas de cálculo, con permisos acotados y aprobación humana en los pasos importantes.' },
      { title: 'Registro de cada acción', body: 'Cada acción del agente deja rastro: sabes qué hizo, con qué información y quién lo aprobó.' },
    ],
    steps: [
      { title: 'Diagnóstico', body: 'Elegimos el primer proceso: repetitivo, frecuente y con reglas claras. Y definimos cómo medir el antes y el después.' },
      { title: 'Diseño', body: 'Definimos qué decide el agente, qué aprueba una persona y a qué sistemas se conecta.' },
      { title: 'Implementación', body: 'Construimos el agente, lo integramos con tus sistemas y lo probamos con casos reales.' },
      { title: 'Acompañamiento', body: 'Medimos, ajustamos y escalamos lo que funciona, con mantenimiento mensual.' },
    ],
    audience: [
      'Áreas administrativas, financieras y de operaciones con procesos repetitivos de varios pasos.',
      'Empresas que usan un ERP o CRM y pierden tiempo pasando datos entre sistemas.',
      'Equipos que quieren empezar con un piloto acotado y medible, no con un proyecto eterno.',
      'Gerencias que necesitan reportes con datos actuales sin depender de que alguien los arme.',
    ],
    faqs: [
      { q: '¿Qué es un agente de IA?', a: 'Es un asistente que recibe un objetivo, consulta la información y las herramientas de tu empresa y ejecuta los pasos para completar una tarea. Combina tres capacidades: entender una instrucción en lenguaje normal, consultar tus datos y actuar en tus sistemas.' },
      { q: '¿En qué se diferencia de un chatbot?', a: 'Un chatbot conversa con guiones o preguntas frecuentes. Un agente entiende el contexto, consulta tus datos y completa un trabajo: llena documentos, registra datos, genera reportes. Un chatbot basta si solo respondes horarios; un agente tiene sentido cuando detrás de la conversación hay trabajo manual.' },
      { q: '¿Qué proceso conviene automatizar primero?', a: 'Uno repetitivo, frecuente y con reglas que alguien podría escribir en una página. Si hoy le quita horas a personas que deberían hacer trabajo de más valor y puedes medir el antes y el después, es buen candidato.' },
      { q: '¿El agente decide solo?', a: 'No. Trabaja con reglas claras, límites sobre qué puede hacer y aprobación humana en los pasos importantes. Cada acción queda registrada para revisarla.' },
      { q: '¿Cuánto cuesta un agente de IA?', a: 'Se cotiza a medida: depende de cuántos procesos cubre, a cuántos sistemas se integra, la calidad de tu información y el volumen de uso. Recomendamos empezar con un piloto de pocas semanas con un criterio de éxito medible.' },
      { q: '¿Qué necesito para empezar?', a: 'Un proceso concreto, acceso a la información que usa, una persona del negocio que lo conozca y un indicador para comparar el antes y el después. No necesitas un equipo técnico propio.' },
    ],
    caseEs: 'escuelasm-asistente-ia-y-sistema',
    blogEs: 'agentes-de-ia-para-empresas',
  },
  assessment: {
    name: 'Diagnóstico de IA',
    summary: 'Analizamos tus procesos y te decimos dónde la IA ahorra más tiempo y dinero, con casos de uso priorizados y una hoja de ruta.',
    seoTitle: 'Diagnóstico de IA para empresas: hoja de ruta | Eclipxia',
    seoDescription: 'Analizamos tus procesos y te entregamos casos de uso de IA priorizados y una hoja de ruta aterrizada a tu negocio. El punto de partida recomendado. Cotización a medida.',
    eyebrow: 'Servicio de apoyo',
    h1: 'Diagnóstico de IA: dónde la inteligencia artificial te ahorra más tiempo y dinero.',
    lede: 'Antes de construir nada, entendemos tu operación. Te entregamos casos de uso priorizados y una hoja de ruta de IA aterrizada a tu negocio, para que inviertas primero donde el retorno es mayor. Es el punto de partida que recomendamos.',
    price: 'Cotización a medida',
    problemTitle: 'Sabes que la IA sirve, pero no por dónde empezar.',
    problem: [
      'Hay demasiadas herramientas, demasiadas promesas y poca claridad sobre qué proceso de tu empresa conviene resolver primero. El riesgo es gastar en un proyecto vistoso que no mueve el negocio.',
      'Un buen primer proyecto de IA es repetitivo, frecuente y medible. Encontrarlo exige mirar la operación con ojos de negocio, no de tecnología.',
    ],
    includes: [
      { title: 'Mapa de procesos candidatos', body: 'Revisamos cómo trabaja cada área e identificamos dónde se pierde tiempo en tareas repetitivas o en buscar información.' },
      { title: 'Casos de uso priorizados', body: 'Cada caso con su retorno esperado, su dificultad y sus requisitos, ordenados para que sepas cuál va primero.' },
      { title: 'Revisión de datos y seguridad', body: 'Qué información existe, en qué estado está y qué cuidados exige antes de ponerla a trabajar con IA.' },
      { title: 'Hoja de ruta', body: 'Un plan por etapas con alcance, indicadores de éxito y la recomendación de cuál solución encaja con cada caso.' },
    ],
    steps: [
      { title: 'Entrevistas', body: 'Hablamos con las personas que operan cada proceso, no solo con gerencia.' },
      { title: 'Análisis', body: 'Evaluamos procesos, información disponible y herramientas que ya usas.' },
      { title: 'Priorización', body: 'Ordenamos los casos por retorno y esfuerzo, y definimos cómo medir el éxito.' },
      { title: 'Entrega y recomendación', body: 'Te presentamos la hoja de ruta y te decimos qué conviene construir primero.' },
    ],
    audience: [
      'Gerencias que quieren usar IA pero no tienen claro qué proceso atacar primero.',
      'Empresas que ya probaron herramientas sueltas y no vieron resultados medibles.',
      'Equipos que van a invertir en un cerebro corporativo o en agentes y quieren hacerlo con un plan.',
      'Empresas que prefieren validar antes de comprometer un presupuesto grande.',
    ],
    faqs: [
      { q: '¿Qué recibo al final del diagnóstico?', a: 'Casos de uso de IA priorizados por retorno y esfuerzo, una hoja de ruta por etapas con indicadores de éxito, y una recomendación clara de qué construir primero.' },
      { q: '¿Tengo que contratar la implementación con ustedes?', a: 'No. El diagnóstico es un entregable en sí mismo y puedes ejecutarlo con quien quieras. Si decides trabajar con nosotros, es el mejor punto de partida.' },
      { q: '¿Cuánto tarda?', a: 'Depende del tamaño de la operación y del número de áreas. Al escribirnos te damos un alcance y un plazo concretos.' },
      { q: '¿Cuánto cuesta?', a: 'Se cotiza a medida según el alcance. Cuéntanos tu empresa por WhatsApp y te respondemos con una propuesta.' },
      { q: '¿Necesito tener mis datos ordenados?', a: 'No. Parte del diagnóstico es revisar en qué estado está tu información y qué hay que ordenar antes de usar IA. Eso puede ser incluso el primer proyecto.' },
    ],
    caseEs: 'agripalmec-plataforma-de-datos',
  },
  training: {
    name: 'Capacitación de equipos en IA',
    summary: 'Talleres prácticos para usar IA en el trabajo real, con criterio y sin exponer la información de la empresa.',
    seoTitle: 'Capacitación en IA para equipos de empresa | Eclipxia',
    seoDescription: 'Talleres prácticos para que tu equipo use inteligencia artificial en su trabajo real, con criterio y sin exponer información de la empresa. Cotización a medida.',
    eyebrow: 'Servicio de apoyo',
    h1: 'Capacitación en IA para equipos: de hacer preguntas sueltas a trabajar con la IA.',
    lede: 'Entrenamos a tu equipo para usar inteligencia artificial en su trabajo real, con ejercicios sobre los documentos que produce a diario, con criterio técnico al mando y sin exponer la información de la empresa.',
    price: 'Cotización a medida',
    problemTitle: 'Tu equipo usa IA, pero sin método y sin reglas.',
    problem: [
      'Cada persona aprendió por su cuenta: algunos le piden cosas sueltas, otros no la usan por miedo, y casi nadie sabe qué información no debería subir. El resultado es uso desigual, resultados inconsistentes y riesgo para la empresa.',
      'Un curso genérico de "prompts" no resuelve eso. Lo que cambia el trabajo es practicar sobre los procesos y documentos reales de cada área, con reglas claras de gobernanza.',
    ],
    includes: [
      { title: 'Talleres prácticos por área', body: 'Cada ejercicio se resuelve en vivo con IA sobre documentos del tipo que tu equipo produce a diario, no sobre ejemplos genéricos.' },
      { title: 'Niveles de uso', body: 'Del uso básico de consulta hasta trabajar con la IA sobre tu propia documentación y con agentes, según la madurez de cada equipo.' },
      { title: 'Reglas de gobernanza', body: 'Qué información se puede usar, qué no, y cuándo la revisión humana es obligatoria. Clave en entornos regulados.' },
      { title: 'Guías internas y plan de adopción', body: 'Material para que el aprendizaje se quede en la empresa, con un plan de adopción a 30, 60 y 90 días.' },
    ],
    steps: [
      { title: 'Levantamiento', body: 'Entendemos los procesos y documentos reales de cada área participante.' },
      { title: 'Diseño del programa', body: 'Armamos ejercicios sobre tu propio material y definimos reglas de uso.' },
      { title: 'Talleres', body: 'Sesiones prácticas en vivo, con casos reales de tu empresa.' },
      { title: 'Adopción', body: 'Guías y plan a 30, 60 y 90 días para sostener el cambio.' },
    ],
    audience: [
      'Áreas técnicas, regulatorias, comerciales o administrativas que producen documentación a diario.',
      'Empresas en entornos regulados donde el criterio humano debe seguir al mando.',
      'Gerencias que quieren que todo el equipo use IA de forma consistente y segura.',
      'Organizaciones que van a implementar un cerebro corporativo y quieren equipos listos para usarlo.',
    ],
    faqs: [
      { q: '¿Qué herramientas de IA se usan en los talleres?', a: 'Las que tu empresa ya usa o puede usar de forma segura, como ChatGPT, Claude, Gemini o Copilot. Nos adaptamos a tu entorno en lugar de imponer una herramienta.' },
      { q: '¿Hace falta experiencia técnica?', a: 'No. Los talleres parten del trabajo real de cada persona, sea comercial, administrativo, técnico o regulatorio.' },
      { q: '¿Cómo cuidan la información de la empresa?', a: 'Definimos reglas de gobernanza desde el inicio: qué se puede subir, qué no y qué revisión humana es obligatoria. Es parte central del programa.' },
      { q: '¿Cuánto dura el programa?', a: 'Depende del número de áreas y del nivel de profundidad. Se arma a medida; escríbenos y te proponemos un formato.' },
      { q: '¿Cuánto cuesta?', a: 'Se cotiza a medida según número de personas, áreas y duración.' },
    ],
    caseEs: 'rocnarf-capacitacion-ia',
  },
  platforms: {
    name: 'Plataformas a medida con IA',
    summary: 'Portales y paneles internos con inteligencia artificial integrada desde el primer día, cuando la herramienta que necesitas no existe.',
    seoTitle: 'Plataformas a medida con IA para empresas | Eclipxia',
    seoDescription: 'Construimos portales, paneles y sistemas internos con inteligencia artificial integrada: la herramienta que tu empresa necesita y no existe. Cotización a medida.',
    eyebrow: 'Servicio de apoyo',
    h1: 'Plataformas a medida con IA: la herramienta que tu empresa necesita y no existe.',
    lede: 'Reemplazamos hojas de cálculo, formularios y herramientas que no se hablan entre sí por una plataforma propia, con inteligencia artificial integrada desde el primer día. Hecha para cómo trabaja tu empresa, no al revés.',
    price: 'Cotización a medida',
    problemTitle: 'Tu operación vive en hojas de cálculo y herramientas que no se hablan.',
    problem: [
      'El mismo dato se escribe tres veces, los reportes se arman a mano y cada área usa su propia herramienta. Las soluciones genéricas obligan a tu empresa a adaptarse a ellas, y las licencias se multiplican.',
      'Cuando la herramienta que necesitas no existe, construirla ya no toma el tiempo ni el costo de antes: con agentes de IA de ingeniería llegamos a producción en semanas.',
    ],
    includes: [
      { title: 'Portales y paneles internos', body: 'Sistemas para tu equipo, tus clientes o tu comunidad, con los flujos y reportes que realmente usan.' },
      { title: 'IA integrada desde el diseño', body: 'Asistentes que resumen, clasifican y responden dentro de la plataforma, y reportes que gerencia pide conversando.' },
      { title: 'Migración de datos', body: 'Traemos el historial de tus herramientas anteriores y lo conciliamos para que nada se pierda.' },
      { title: 'Permisos y trazabilidad', body: 'Acceso por rol, registro de cada consulta y cada acción, y acceso de solo lectura donde corresponde.' },
    ],
    steps: [
      { title: 'Diagnóstico', body: 'Entendemos el proceso, los datos y las personas que lo usan.' },
      { title: 'Diseño', body: 'Definimos pantallas, flujos, alcance e indicadores de éxito antes de construir.' },
      { title: 'Construcción', body: 'Desarrollo por entregas cortas, con tu equipo probando desde las primeras semanas.' },
      { title: 'Lanzamiento y mantenimiento', body: 'Puesta en producción, capacitación y mejora continua.' },
    ],
    audience: [
      'Empresas que operan con varias hojas de cálculo, formularios y herramientas sueltas.',
      'Organizaciones que pagan varias licencias por herramientas que cubren solo una parte del trabajo.',
      'Comunidades, asociaciones y empresas que necesitan un portal propio para sus usuarios.',
      'Gerencias que quieren consultar sus datos en vivo, preguntando en lenguaje normal.',
    ],
    faqs: [
      { q: '¿Cuándo conviene construir una plataforma a medida?', a: 'Cuando la herramienta que necesitas no existe o cuando las existentes te obligan a duplicar datos y trabajo manual. Si una herramienta del mercado resuelve tu caso, te lo decimos.' },
      { q: '¿Cuánto tarda?', a: 'Depende del alcance. Trabajamos con agentes de IA de ingeniería y entregas cortas: en nuestros casos hemos pasado de la primera versión a producción en semanas.' },
      { q: '¿El sistema será mío?', a: 'Sí. La plataforma se construye para tu empresa y tus datos te pertenecen. Definimos contigo la propiedad y el alojamiento al inicio del proyecto.' },
      { q: '¿Pueden migrar los datos de mis herramientas actuales?', a: 'Sí. Migramos y conciliamos el historial para que cuadre contra el sistema anterior antes de apagarlo.' },
      { q: '¿Cuánto cuesta?', a: 'Se cotiza a medida según el alcance, los módulos y las integraciones. Escríbenos y te proponemos una primera etapa acotada.' },
    ],
    caseEs: 'altitude-ops',
  },
};

const en: Record<ServiceId, ServiceCopy> = {
  'operating-brain': {
    name: 'AI Operating Brain',
    summary: 'An AI operating system for your business: we organize your company knowledge in the SharePoint, OneDrive or Google Drive you already use, so Copilot, ChatGPT, Claude or Gemini work with your brand, clients and processes.',
    seoTitle: 'AI Operating System for Business | AI Operating Brain | Eclipxia',
    seoDescription: 'The AI Operating Brain is an AI operating system for your business: your knowledge organized in SharePoint or Drive so Copilot, ChatGPT or Claude work your way. From $1,500.',
    eyebrow: 'Service · Entry product',
    h1: 'AI Operating Brain: an AI operating system for your business.',
    lede: 'We organize your brand, clients and processes inside the SharePoint, OneDrive or Google Drive you already use, so Copilot, ChatGPT, Claude or Gemini answer the way your best employee would. No new systems to install and no vendor lock-in. It is an AI OS for business built on tools you already pay for.',
    price: 'From $1,500 · Ready in 2 to 4 weeks',
    problemTitle: 'Your team already uses AI. The problem is that it knows nothing about your company.',
    problem: [
      "Everyone uses AI their own way: one person pastes a paragraph from the manual, another asks for a proposal with zero context, and a third gets generic copy that doesn't sound like your company. The AI isn't failing. It just doesn't know anything about your business.",
      'Meanwhile, what matters lives in emails, chats, loose PDFs and the heads of two or three people. And custom "AI agent" builds tend to be expensive, brittle and tie you to a single vendor.',
      "Most companies don't need another platform. They need their information organized and an AI that knows where to look.",
    ],
    includes: [
      { title: 'Folders by topic', body: 'Brand, clients, processes and leadership, each with clean, up-to-date documents, inside your own cloud.' },
      { title: 'A map file in every folder', body: 'A short document that tells the AI what is in there, when to use it and which rules to follow. Think of the index of a manual, written so an AI can read it.' },
      { title: 'Recipes for everyday tasks', body: 'Five to ten ready-to-use instructions per module for what your team does every day, like building a proposal or summarizing a client account.' },
      { title: 'Permissions by team', body: 'Never one folder with everything: we split it by team and use the native SharePoint or Drive permissions. Each person, and the AI they use, sees only what their role allows.' },
    ],
    steps: [
      { title: 'Assessment', body: 'Interviews to learn which questions get asked every day, which documents exist and who should see what.' },
      { title: 'Build', body: 'AI extracts and classifies your existing material and we design the structure, the maps and the recipes.' },
      { title: 'Training', body: 'A hands-on session for each team, using real cases from your company.' },
      { title: 'Monthly curation', body: 'Optional: we keep the folders clean, add modules and track usage.' },
    ],
    audience: [
      'Small and mid-sized teams (5 to 50 people) already using Copilot, ChatGPT, Claude or Gemini.',
      'Agencies, consultancies, schools and service firms that manage lots of clients.',
      'Leaders who want the whole team working from the same resources and the same rules.',
      "Companies that don't want to stand up servers or depend on a single AI vendor.",
    ],
    faqs: [
      { q: 'What is an AI Operating Brain?', a: 'It is a folder structure designed so an AI can read and use it: folders by topic, a map file in each one and recipes for common tasks. Instead of copying and pasting context into every chat, the AI goes to the folder to find the information.' },
      { q: 'How much does it cost?', a: 'Between $1,500 and $3,500, depending on the number of modules and how much material needs organizing. Monthly curation is optional and quoted separately. There are no extra licenses or servers: it runs on the AI your company already pays for.' },
      { q: 'Which AI tools does it work with?', a: 'Microsoft 365 Copilot, ChatGPT, Claude and Gemini, which can already read SharePoint, OneDrive and Google Drive folders. The same folder works with any of them, so if you switch tools tomorrow, your knowledge stays put.' },
      { q: 'Does my information leave my company?', a: "No. Your knowledge lives in your own SharePoint, OneDrive or Google Drive, under the permissions you already have. It doesn't sit on our platform or any AI vendor's." },
      { q: 'How long does it take?', a: 'A typical project takes 2 to 4 weeks. The fastest way to see it work is to start with a single module, usually brand and proposals or clients.' },
      { q: 'How is it different from the Private AI Brain?', a: 'The AI Operating Brain needs no new infrastructure and is ideal for small and mid-size teams. The Private AI Brain is a platform installed on your own server, built for companies with a lot of documentation and more users. Many companies start with the first.' },
    ],
    caseEs: 'cerebro-corporativo-altitude',
    blogEs: 'cerebro-operativo-ia',
    offer: { low: 1500, high: 3500 },
  },
  'private-brain': {
    name: 'Private AI Brain',
    summary: 'AI that knows your company documents, procedures and data, installed on your own server, with role-based permissions and cited sources.',
    seoTitle: 'Private AI for Business | AI Knowledge Base | Eclipxia',
    seoDescription: 'A private AI knowledge base for your business: an assistant that answers from your company documents, cites its sources and runs on your own server. Custom quote.',
    eyebrow: 'Core service',
    h1: 'Private AI Brain: private AI for business that knows your documents.',
    lede: 'Think ChatGPT or Copilot with your company documents, running on your own infrastructure. We load your manuals, policies, contracts, catalogs and databases. Your team asks in plain language and gets the right answer instantly, with the source cited, and your information never leaves your environment.',
    price: 'Custom quote',
    problemTitle: 'Your knowledge is scattered and your data is leaking into personal AI accounts.',
    problem: [
      'Manuals, policies and contracts are spread across folders, inboxes and the heads of a few people. Every question interrupts the person who "just knows how it works."',
      "And your team already uses AI, often through personal accounts, uploading contracts, numbers and strategy that the company can't see or control.",
      "Paying a per-seat license for the whole payroll doesn't scale well, and generic tools don't know your processes or tell you where an answer came from.",
    ],
    includes: [
      { title: 'Answers from your documents', body: 'Upload PDFs, Word, Excel, PowerPoint and scanned files. It answers from your information, not generic internet data.' },
      { title: 'Every answer cites its source', body: "It shows which document and section an answer came from, one click to the passage. If there isn't enough information, it says so instead of making something up." },
      { title: 'Brains by department', body: 'Legal, HR, Operations or Finance, each with its own knowledge, instructions and access.' },
      { title: 'Users, roles and corporate login', body: 'Role-based permissions, sign-in with Google Workspace or Microsoft, and instant access removal when someone leaves.' },
      { title: 'On your own infrastructure', body: 'Installed in your cloud or on a dedicated private server. The documents, index, logs and backups are yours.' },
      { title: 'Audit trail and usage controls', body: 'See who asked what, which sources were used and how much was consumed, with limits per user, team and company.' },
    ],
    steps: [
      { title: 'Assessment and prototype', body: 'We review your data security and build a working prototype with your most critical documents.' },
      { title: 'Implementation', body: 'Deployment on your infrastructure, corporate login and the first department brains.' },
      { title: 'Adoption', body: 'We train your team to use it well from day one, with real cases from your company.' },
      { title: 'Monthly maintenance', body: 'Monitoring, knowledge updates, usage optimization and improvements guided by the answers your team rates.' },
    ],
    audience: [
      'Companies with heavy documentation: contracts, regulations, manuals and procedures.',
      'Organizations with dozens or hundreds of users who need consistent answers.',
      "Sensitive industries (healthcare, pharma, legal, financial) where information can't leave the building.",
      'Leaders who want to stop depending on the one person who knows where everything is.',
    ],
    faqs: [
      { q: 'What is a private AI brain?', a: "It is a ChatGPT-style assistant connected to your company documents and data and installed on your own infrastructure. It answers from your information, cites its sources and respects each role's permissions." },
      { q: 'Is my data used to train public AI?', a: 'No. We use direct enterprise connections with zero retention: the model provider does not store or train on your data. Only the question and the passages needed to answer travel to the model, never your full documents.' },
      { q: 'How do you keep the AI from making things up?', a: "It answers only from what it retrieves from your documents, cites where it came from and, if there isn't enough information, says so. Before going live we test it with real questions from your team and their correct answers." },
      { q: 'Does each team see only its own content?', a: "Yes. Brains are separated by team and each group sees only its own. An analyst can't query leadership documents, and if a corporate account is deactivated, access ends instantly." },
      { q: 'How much does it cost and how long does it take?', a: 'It is a custom quote, because it depends on document volume, number of teams and integrations. A typical project takes 1 to 3 months. Reach out and we will send you a concrete proposal.' },
      { q: 'Have you built something like this before?', a: 'Yes. We built the corporate brain for a marketing agency, with seven specialized agents, and we are currently building the corporate brain for Rocnarf, a pharmaceutical lab (project in progress).' },
    ],
    caseEs: 'cerebro-corporativo-altitude',
    blogEs: 'asistente-de-ia-con-documentos-de-la-empresa',
  },
  agents: {
    name: 'AI Agents for Operations',
    summary: 'Agents that run multi-step back-office processes connected to your systems: invoice audits, employee onboarding and live reporting.',
    seoTitle: 'AI Agents for Business Operations | AI Automation | Eclipxia',
    seoDescription: 'AI agents that run entire processes connected to your ERP, CRM and email: invoice audits, employee onboarding and live reports. AI automation agency. Custom quote.',
    eyebrow: 'Core service',
    h1: 'AI agents for business operations: processes that run themselves, start to finish.',
    lede: "An AI agent doesn't just answer. It looks up your company's information, uses your tools and gets the task done. We connect AI reasoning to your ERP, CRM, email and spreadsheets so your team stops losing hours to repetitive work.",
    price: 'Custom quote',
    problemTitle: 'Your team burns hours moving information from one system to another.',
    problem: [
      'Quotes built by hand, reports copied into a spreadsheet every week, invoices checked one at a time, data retyped from an email into a system. It is repetitive work that comes down to finding information and moving it between tools.',
      "A traditional chatbot doesn't fix that: it chats, but it doesn't execute. The real work sits behind the conversation, and today a person does it manually.",
    ],
    includes: [
      { title: 'Invoice audits', body: "Matches every invoice against its purchase order and flags what doesn't add up, so your team reviews exceptions instead of typing." },
      { title: 'Employee onboarding', body: 'Paperwork, access and orientation for every new hire, with automatic follow-up on what is missing.' },
      { title: 'Live reporting', body: "Leadership asks in plain language and gets the report with today's data, without waiting for someone to build it." },
      { title: 'Quotes and customer support', body: 'Draft quotes using your pricing rules and answers to common customer questions from real company information, handing anything sensitive to a person.' },
      { title: 'Connected to your systems', body: 'ERP, CRM, email and spreadsheets, with scoped permissions and human approval on the important steps.' },
      { title: 'A log of every action', body: 'Every agent action leaves a trail: you know what it did, with what information and who approved it.' },
    ],
    steps: [
      { title: 'Assessment', body: 'We pick the first process: repetitive, frequent and rule-based. And we define how to measure before and after.' },
      { title: 'Design', body: 'We define what the agent decides, what a person approves and which systems it connects to.' },
      { title: 'Implementation', body: 'We build the agent, integrate it with your systems and test it on real cases.' },
      { title: 'Ongoing support', body: 'We measure, tune and scale what works, with monthly maintenance.' },
    ],
    audience: [
      'Finance, admin and operations teams with repetitive, multi-step processes.',
      'Companies running an ERP or CRM that lose time moving data between systems.',
      'Teams that want to start with a scoped, measurable pilot, not a never-ending project.',
      'Leaders who need reports with current data without depending on someone to compile them.',
    ],
    faqs: [
      { q: 'What is an AI agent?', a: "It is an assistant that takes a goal, looks up your company's information and tools, and carries out the steps to finish a task. It combines three abilities: understanding an instruction in plain language, looking up your data and acting in your systems." },
      { q: 'How is an AI agent different from a chatbot?', a: 'A chatbot talks, following scripts or FAQs. An agent understands context, looks up your data and completes a job: it fills in documents, logs data, generates reports. A chatbot is enough if you only answer store hours; an agent makes sense when there is manual work behind the conversation.' },
      { q: 'Which process should we automate first?', a: 'One that is repetitive, frequent and rule-based, the kind of rules someone could write on a single page. If it eats hours from people who should be doing higher-value work and you can measure before and after, it is a good candidate.' },
      { q: 'Does the agent make decisions on its own?', a: 'No. It works within clear rules, with limits on what it can do and human approval on the important steps. Every action is logged for review.' },
      { q: 'How much does an AI agent cost?', a: 'It is a custom quote: it depends on how many processes it covers, how many systems it plugs into, the quality of your data and usage volume. We recommend starting with a pilot of a few weeks with a measurable success criterion.' },
      { q: 'What do we need to get started?', a: 'A specific process, access to the information it uses, a business owner who knows it well and a metric to compare before and after. You do not need an in-house technical team.' },
    ],
    caseEs: 'escuelasm-asistente-ia-y-sistema',
    blogEs: 'agentes-de-ia-para-empresas',
  },
  assessment: {
    name: 'AI Assessment',
    summary: 'We analyze your processes and tell you where AI saves the most time and money, with prioritized use cases and a roadmap.',
    seoTitle: 'AI Consulting for Business: AI Assessment & Roadmap | Eclipxia',
    seoDescription: 'AI consulting for Miami and US businesses: we analyze your processes and deliver prioritized AI use cases and a practical roadmap. The recommended starting point. Custom quote.',
    eyebrow: 'Supporting service',
    h1: 'AI Assessment: AI consulting that shows where AI saves you the most time and money.',
    lede: 'Before building anything, we learn your operation. You get prioritized use cases and an AI roadmap grounded in your business, so you invest first where the return is highest. If you are looking for an AI consultant in Miami or anywhere in the US, this is where we recommend you start.',
    price: 'Custom quote',
    problemTitle: "You know AI works, but you don't know where to start.",
    problem: [
      "There are too many tools, too many promises and too little clarity on which process in your company to tackle first. The risk is spending on a flashy project that doesn't move the business.",
      'A good first AI project is repetitive, frequent and measurable. Finding it takes looking at your operation through a business lens, not a technology one.',
    ],
    includes: [
      { title: 'Process map of candidates', body: 'We review how each team works and pinpoint where time is lost to repetitive tasks or to hunting for information.' },
      { title: 'Prioritized use cases', body: 'Each case with its expected return, difficulty and requirements, ranked so you know which one goes first.' },
      { title: 'Data and security review', body: 'What information exists, what shape it is in and what care it needs before it goes to work with AI.' },
      { title: 'Roadmap', body: 'A staged plan with scope, success metrics and a recommendation of which solution fits each case.' },
    ],
    steps: [
      { title: 'Interviews', body: 'We talk with the people who run each process, not just leadership.' },
      { title: 'Analysis', body: 'We evaluate processes, available information and the tools you already use.' },
      { title: 'Prioritization', body: 'We rank cases by return and effort, and define how success will be measured.' },
      { title: 'Delivery and recommendation', body: 'We present the roadmap and tell you what to build first.' },
    ],
    audience: [
      'Leaders who want to use AI but are not sure which process to attack first.',
      'Companies that tried a few standalone tools and saw no measurable results.',
      'Teams about to invest in an AI knowledge base or agents who want to do it with a plan.',
      'Companies that prefer to validate before committing a big budget.',
    ],
    faqs: [
      { q: 'What do I get at the end of the assessment?', a: 'AI use cases prioritized by return and effort, a staged roadmap with success metrics and a clear recommendation of what to build first.' },
      { q: 'Do I have to hire you for the implementation?', a: 'No. The assessment stands on its own and you can execute it with whoever you like. If you decide to work with us, it is the best place to start.' },
      { q: 'How long does it take?', a: 'It depends on the size of the operation and the number of teams. When you reach out, we give you a specific scope and timeline.' },
      { q: 'How much does it cost?', a: 'It is a custom quote based on scope. Tell us about your company on WhatsApp and we will send a proposal.' },
      { q: 'Does my data need to be organized first?', a: 'No. Part of the assessment is checking what shape your information is in and what needs cleaning up before using AI. That can even be your first project.' },
      { q: 'Do you work with companies in Miami and the US?', a: 'Yes. We are based in Ecuador and work remotely with businesses in Miami, across the US and throughout Latin America, in English and Spanish.' },
    ],
    caseEs: 'agripalmec-plataforma-de-datos',
  },
  training: {
    name: 'AI Team Training',
    summary: 'Hands-on workshops so your team uses AI in real work, with good judgment and without exposing company information.',
    seoTitle: 'AI Training for Teams and Companies | Eclipxia',
    seoDescription: 'Hands-on AI training for your team: workshops built on your real documents and processes, with clear governance so company information stays protected. Custom quote.',
    eyebrow: 'Supporting service',
    h1: 'AI training for teams: from asking the AI random questions to working with it.',
    lede: 'We train your team to use AI in their real work, with exercises on the documents they produce every day, human judgment in charge and no exposure of company information.',
    price: 'Custom quote',
    problemTitle: 'Your team uses AI, but with no method and no rules.',
    problem: [
      "Everyone learned on their own: some ask it random things, others avoid it out of caution, and almost nobody knows what information they shouldn't upload. The result is uneven use, inconsistent output and risk for the company.",
      'A generic "prompting" course will not fix that. What changes the work is practicing on the real processes and documents of each team, with clear governance rules.',
    ],
    includes: [
      { title: 'Hands-on workshops by team', body: 'Every exercise is solved live with AI on the kinds of documents your team produces daily, not generic examples.' },
      { title: 'Levels of use', body: "From basic queries to working with AI on your own documentation and with agents, matched to each team's maturity." },
      { title: 'Governance rules', body: 'What information can be used, what cannot and when human review is mandatory. Essential in regulated environments.' },
      { title: 'Internal guides and adoption plan', body: 'Material so the learning stays in the company, with a 30-60-90 day adoption plan.' },
    ],
    steps: [
      { title: 'Discovery', body: 'We learn the real processes and documents of each participating team.' },
      { title: 'Program design', body: 'We build exercises from your own material and set rules of use.' },
      { title: 'Workshops', body: 'Live, hands-on sessions with real cases from your company.' },
      { title: 'Adoption', body: 'Guides and a 30-60-90 day plan to make the change stick.' },
    ],
    audience: [
      'Technical, regulatory, sales or admin teams that produce documentation every day.',
      'Companies in regulated environments where human judgment must stay in charge.',
      'Leaders who want the whole team using AI consistently and safely.',
      'Organizations about to roll out an AI knowledge base that want teams ready to use it.',
    ],
    faqs: [
      { q: 'Which AI tools are used in the workshops?', a: 'The ones your company already uses or can use safely, such as ChatGPT, Claude, Gemini or Copilot. We adapt to your environment instead of pushing a tool.' },
      { q: 'Do participants need technical experience?', a: "No. The workshops start from each person's real work, whether in sales, admin, technical or regulatory roles." },
      { q: 'How do you protect company information?', a: 'We set governance rules from the start: what can be uploaded, what cannot and which human review is mandatory. It is a core part of the program.' },
      { q: 'How long is the program?', a: 'It depends on the number of teams and how deep you want to go. It is built to order; reach out and we will propose a format.' },
      { q: 'How much does it cost?', a: 'It is a custom quote based on the number of people, teams and duration.' },
    ],
    caseEs: 'rocnarf-capacitacion-ia',
  },
  platforms: {
    name: 'Custom AI Platforms',
    summary: 'Internal portals and dashboards with AI built in from day one, for when the tool you need does not exist.',
    seoTitle: 'Custom AI Platforms and Internal Tools | Eclipxia',
    seoDescription: 'We build custom portals, dashboards and internal systems with AI built in: the tool your company needs that does not exist yet. Custom quote.',
    eyebrow: 'Supporting service',
    h1: 'Custom AI platforms: the tool your company needs that does not exist yet.',
    lede: 'We replace spreadsheets, forms and tools that do not talk to each other with a platform of your own, with AI built in from day one. Made for the way your company works, not the other way around.',
    price: 'Custom quote',
    problemTitle: "Your operation lives in spreadsheets and tools that don't talk to each other.",
    problem: [
      'The same data gets typed three times, reports are built by hand and every team runs its own tool. Off-the-shelf software forces your company to adapt to it, and the licenses keep piling up.',
      'When the tool you need does not exist, building it no longer takes the time or the budget it used to: with AI engineering agents, we get to production in weeks.',
    ],
    includes: [
      { title: 'Portals and internal dashboards', body: 'Systems for your team, your customers or your community, with the workflows and reports they actually use.' },
      { title: 'AI built in by design', body: 'Assistants that summarize, classify and answer inside the platform, and reports leadership can request by simply asking.' },
      { title: 'Data migration', body: 'We bring over the history from your previous tools and reconcile it so nothing gets lost.' },
      { title: 'Permissions and audit trail', body: 'Role-based access, a record of every query and action, and read-only access where it makes sense.' },
    ],
    steps: [
      { title: 'Assessment', body: 'We learn the process, the data and the people who use it.' },
      { title: 'Design', body: 'We define screens, workflows, scope and success metrics before building.' },
      { title: 'Build', body: 'Development in short deliveries, with your team testing from the first weeks.' },
      { title: 'Launch and maintenance', body: 'Go-live, training and continuous improvement.' },
    ],
    audience: [
      'Companies running on several spreadsheets, forms and standalone tools.',
      'Organizations paying for multiple licenses for tools that each cover only part of the job.',
      'Communities, associations and companies that need their own portal for their users.',
      'Leaders who want to query their data live by simply asking in plain language.',
    ],
    faqs: [
      { q: 'When does a custom platform make sense?', a: 'When the tool you need does not exist, or when the ones that do force you into duplicate data entry and manual work. If an off-the-shelf tool solves your case, we will tell you.' },
      { q: 'How long does it take?', a: 'It depends on scope. We work with AI engineering agents and short deliveries: in our projects we have gone from a first version to production in a matter of weeks.' },
      { q: 'Will I own the system?', a: 'Yes. The platform is built for your company and your data belongs to you. We agree on ownership and hosting with you at the start of the project.' },
      { q: 'Can you migrate the data from my current tools?', a: 'Yes. We migrate and reconcile the history so it matches the old system before it is switched off.' },
      { q: 'How much does it cost?', a: 'It is a custom quote based on scope, modules and integrations. Reach out and we will propose a focused first phase.' },
    ],
    caseEs: 'altitude-ops',
  },
};

export const serviceCopy: Record<Lang, Record<ServiceId, ServiceCopy>> = { es, en };
