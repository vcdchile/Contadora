export const BRAND = {
  shortName: 'MJ Contadora',
  fullName: 'MJ · Tu Contadora Online',
  owner: 'María José Álvarez',
  credentials: 'Contadora Auditora y Licenciada en Contabilidad y Tributación',
  logoSrc: './assets/aistudio/IMG-20261228-WA0041_0988e294.jpg',
  whatsappNumber: '56944532999',
  whatsappDisplay: '+56 9 4453 2999',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    'Hola María José, vi tu página web y me gustaría recibir información sobre tus servicios de asesoría contable y tributaria.';
  const text = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export const HERO_CONTENT = {
  kicker: 'Contadora Auditora · Asesoría en todo Chile',
  title: 'Tu contabilidad en buenas manos',
  subtitle:
    'Asesoría contable y tributaria 100% online, para que puedas concentrarte en hacer crecer tu negocio.',
  facts: [
    {label: 'Trayectoria', value: 'Desde 2022'},
    {label: 'Modalidad', value: '100% Online'},
    {label: 'Cobertura', value: 'Todo Chile'},
  ],
} as const;

export const ABOUT_CONTENT = {
  heading: 'Sobre mí',
  paragraphs: [
    'Soy María José Álvarez, Contadora Auditora y Licenciada en Contabilidad y Tributación. Desde el año 2022 me desempeño en el área contable, actualmente como contadora independiente, asesorando a emprendedores, profesionales y empresas en la gestión de sus obligaciones contables, tributarias y laborales.',
    'Me apasiona mi profesión y, especialmente, poder ayudar a mis clientes a comprender cómo funciona la contabilidad de sus negocios. Creo que un buen servicio contable no consiste solamente en cumplir con las declaraciones de impuestos, sino también en acompañar, orientar y entregar información que permita tomar mejores decisiones. Mi objetivo es que cada cliente pueda contar con una asesoría cercana y personalizada, donde sus dudas sean escuchadas, sus obligaciones estén al día y pueda desarrollar su negocio con mayor tranquilidad y confianza.',
  ],
  quote:
    'Un buen servicio contable no consiste solamente en cumplir con las declaraciones de impuestos, sino también en acompañar, orientar y entregar información que permita tomar mejores decisiones.',
  ledger: [
    {label: 'Nombre', value: 'María José Álvarez'},
    {label: 'Profesión', value: 'Contadora Auditora'},
    {label: 'Grado académico', value: 'Licenciada en Contabilidad y Tributación'},
    {label: 'Experiencia', value: 'Desde 2022 en el área contable'},
    {label: 'Atención', value: 'Independiente · 100% Online'},
    {label: 'WhatsApp', value: BRAND.whatsappDisplay},
  ],
} as const;

export const PURPOSE_CONTENT = {
  mission: {
    index: '01',
    title: 'Misión',
    paragraphs: [
      'Entregar asesoría contable, tributaria y laboral de manera profesional, cercana y personalizada, ayudando a emprendedores, profesionales y empresas a cumplir correctamente con sus obligaciones y comprender la situación financiera y tributaria de sus negocios.',
      'Buscamos simplificar la gestión contable mediante herramientas digitales, acompañamiento permanente y orientación estratégica, contribuyendo al crecimiento y desarrollo de cada uno de nuestros clientes.',
    ],
  },
  vision: {
    index: '02',
    title: 'Visión',
    paragraphs: [
      'Consolidarnos como una marca reconocida en asesoría contable y tributaria online, destacando por la confianza, responsabilidad y compromiso con nuestros clientes.',
      'Aspiramos a acercar la contabilidad a las personas y empresas, demostrando que una gestión contable bien llevada no solo permite cumplir obligaciones, sino también identificar oportunidades, optimizar recursos y tomar decisiones que impulsen el crecimiento de cada negocio.',
    ],
  },
} as const;

export interface ServiceGroup {
  id: 'contabilidad' | 'transporte' | 'rrhh' | 'formalizacion';
  index: string;
  shortLabel: string;
  title: string;
  description: string;
  items: string[];
  featuredDark?: boolean;
  whatsappMessage: string;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'contabilidad',
    index: '01',
    shortLabel: 'Contabilidad',
    title: 'Contabilidad y tributación',
    description:
      'Gestión mensual ordenada, declaraciones al día y acompañamiento tributario claro para tomar mejores decisiones.',
    items: [
      'Contabilidad mensual.',
      'Declaraciones de IVA (F29).',
      'Declaración anual de renta (F22).',
      'Determinación de régimen tributario.',
      'Balances y estados financieros, según plan contratado.',
      'Carpeta tributaria y documentación para instituciones financieras.',
      'Planificación y orientación tributaria.',
    ],
    whatsappMessage:
      'Hola María José, me gustaría consultar por el servicio de Contabilidad y tributación.',
  },
  {
    id: 'transporte',
    index: '02',
    shortLabel: 'Transporte',
    title: 'Asesoría para empresas de transporte',
    description:
      'Apoyo tributario especializado para el rubro transporte y optimización de beneficios vigentes.',
    items: [
      'Gestión tributaria del rubro transporte.',
      'Declaraciones y obligaciones tributarias.',
      'Asesoría sobre recuperación del impuesto específico al petróleo diésel, cuando corresponda.',
      'Orientación sobre beneficios tributarios aplicables al sector.',
    ],
    featuredDark: true,
    whatsappMessage:
      'Hola María José, tengo una empresa de transporte y me gustaría consultar por tu asesoría especializada.',
  },
  {
    id: 'rrhh',
    index: '03',
    shortLabel: 'RRHH',
    title: 'RRHH',
    description:
      'Cumplimiento laboral y previsional completo para respaldar la relación con tu equipo de trabajo.',
    items: [
      'Contratos de trabajo.',
      'Anexos de contrato.',
      'Liquidaciones de sueldo.',
      'Finiquitos.',
      'Gestión de licencias médicas.',
      'Tramitaciones ante la Dirección del Trabajo.',
      'Pago de cotizaciones previsionales.',
    ],
    whatsappMessage:
      'Hola María José, me gustaría consultar por el servicio de RRHH y remuneraciones.',
  },
  {
    id: 'formalizacion',
    index: '04',
    shortLabel: 'Formalización',
    title: 'Formalización y gestión empresarial',
    description:
      'Acompañamiento paso a paso desde el inicio de tu proyecto hasta su regularización ante instituciones.',
    items: [
      'Inicio de actividades.',
      'Constitución de empresas.',
      'Obtención de patente municipal.',
      'Asesoría y regularización ante el SII.',
      'Apoyo en documentación para bancos y otras instituciones.',
    ],
    whatsappMessage:
      'Hola María José, me gustaría consultar por el servicio de Formalización y gestión empresarial.',
  },
];

export const NAV_LINKS = [
  {href: '#sobre-mi', label: 'Sobre mí'},
  {href: '#proposito', label: 'Propósito'},
  {href: '#servicios', label: 'Servicios'},
  {href: '#contacto', label: 'Contacto'},
] as const;
