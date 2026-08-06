import { ref, computed } from 'vue'

const messages = {
  es: {
    role: 'Desarrollador Web Full-Stack',
    located: 'Barquisimeto, Venezuela — Remoto',
    available: 'DISPONIBLE EN TODO EL MUNDO · REMOTO',
    intro:
      'Construyo aplicaciones escalables y centradas en el usuario. Diseño experiencias que se adaptan a cada entorno y siguen siendo útiles cuando el mundo pierde conectividad.',
    cta_work: 'Ver proyectos',
    cta_talk: 'Hablemos',

    section_about: 'acerca',
    about_heading: 'Un desarrollador que piensa en quién usará la aplicación, no solo en el código.',
    stats: [
      { value: '5+', label: 'PROYECTOS ENTREGADOS' },
      { value: '3y', label: 'ESCRIBIENDO CÓDIGO' },
      { value: '100%', label: 'FOCO EN EL USUARIO' },
      { value: '∞', label: 'CAFÉ CONSUMIDO' },
    ],
    pillars: [
      {
        id: '01',
        title: 'Resiliente por diseño',
        body: 'Creo experiencias que se adaptan al entorno de quien las usa: rápidas en cualquier dispositivo y capaces de seguir trabajando incluso cuando la conexión falla. La tecnología no debería ser un privilegio.',
      },
      {
        id: '02',
        title: 'Escalable',
        body: 'Arquitectura limpia, tipos y bases de datos relacionales bien modeladas. Construyo sistema que crece con uso real, no solo con demos.',
      },
      {
        id: '03',
        title: 'Centrado en tu meta',
        body: 'Traduzco objetivos de negocio en productos. Te pregunto lo correcto, comunico claro y trato tu lanzamiento como si fuera mío.',
      },
    ],
    education: {
      label: 'EDUCACIÓN',
      degree: 'Ingeniería en Informática',
      place: 'UCLA · Barquisimeto, Venezuela',
      meta: 'Graduación prevista: 2028',
    },

    section_capabilities: 'capacidades',
    capabilities: [
      {
        id: '01',
        title: 'Frontend',
        items: ['Vue.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
      },
      {
        id: '02',
        title: 'Backend',
        items: ['Node.js', 'Express.js', 'REST APIs'],
      },
      {
        id: '03',
        title: 'Bases de datos',
        items: ['Supabase', 'PostgreSQL', 'MySQL', 'SQL'],
      },
      {
        id: '04',
        title: 'Tooling',
        items: ['Git', 'GitHub', 'Docker', 'WSL2'],
      },
    ],
    marquee: ['CONSTRUYENDO RÁPIDO', 'SITIOS RECONOCIBLES'],
    signature_star: '✳',

    section_work: 'proyectos',
    work_period: '2024 — 2026',
    projects: [
      {
        id: '01',
        slug: 'centro-de-acopio',
        title: 'Centro de Acopio',
        category: 'HUMANITARIO / ONG',
        year: '2026',
        body: 'Aplicación de escritorio para automatizar el inventario y rastrear la distribución de ayuda humanitaria en centros de acopio.',
        repo: 'https://github.com/JStarWave84/control-centro-de-acopio-ftr',
        org: 'Fundación Tejiendo Redes (Voluntario) — Barquisimeto, Venezuela',
        period: 'Junio 2026 – Julio 2026',
        stack: ['Vue 3', 'Vite', 'Tailwind CSS 4', 'Tauri v2 (Rust)', 'SQLite', 'Supabase + Auth'],
        detail: [
          'Aplicación de escritorio segura para automatizar la gestión de inventario y rastrear la distribución de ayuda humanitaria en centros de acopio locales.',
          'Base de datos relacional local para gestionar la asignación de recursos.',
          'Reducción de errores en el registro manual de suministros y optimización en la generación de reportes.',
        ],
      },
      {
        id: '02',
        slug: 'campus-wallet',
        title: 'Campus Wallet',
        category: 'TRANSPORTE / ESTUDIANTIL',
        year: '2025',
        body: 'PWA para el transporte universitario: billetera virtual recargable y pago por QR en puntos de acceso.',
        repo: 'https://github.com/JStarWave84/app-colaboracion-transporte-pwa',
        org: 'UCLA, Centro de Estudiantes — Barquisimeto, Venezuela',
        period: 'Diciembre 2025 – Marzo 2026',
        stack: [
          'Vue 3',
          'Vite',
          'Tailwind CSS 4',
          'TypeScript',
          'Pinia',
          'Supabase',
          'Firebase',
          'vue-qrcode-reader',
          'PWA (vite-plugin-pwa)',
        ],
        detail: [
          'PWA para automatizar el cobro de colaboraciones en el transporte universitario mediante billeteras virtuales recargables e identificación por QR.',
          'Endpoints seguros para pagos y escaneo, eliminando la dependencia del efectivo físico.',
          'Uso para miles de estudiantes, agilizando los tiempos de abordaje.',
        ],
      },
      {
        id: '03',
        slug: 'sistema-gem',
        title: 'Sistema GEM',
        category: 'SALUD / HACKATHON',
        year: '2024',
        body: 'Prototipo para gestionar y auditar la distribución de medicamentos crónicos en la comunidad Santos Luzardo.',
        repo: 'https://github.com/JStarWave84/Hackathon-Sistema-GEM',
        org: 'Barquisimeto Consultative Council Hackathon — Barquisimeto, Venezuela',
        period: 'Septiembre 2024 – Octubre 2024',
        stack: ['Vue 3', 'Vite', 'Bootstrap 5', 'Supabase', 'SweetAlert2', 'vue-router'],
        detail: [
          'Prototipo de sistema de información para gestionar y auditar la distribución de medicamentos crónicos en la comunidad Santos Luzardo.',
          'Diseño de esquemas de base de datos y lógica de seguimiento bajo las limitaciones de un hackathon.',
          'Soluciones a desafíos complejos de distribución de recursos.',
        ],
      },
    ],
    projectCta: 'Conócelo',
    projectView: 'Ver proyecto',
    backToHome: 'Volver',
    section_detail: 'Detalles',
    viewRepo: 'Ver código en GitHub',
    notFound: 'Proyecto no encontrado.',

    section_contact: 'contacto',
    contact_heading: 'Construyamos algo.',
    contact_sub: '¿Tienes una idea en mente? Cuéntamela. Respondo a cada propuesta seria en 24 horas.',
    whatsapp_label: 'SOLO WHATSAPP · CREEMOS ALGO GRANDE JUNTOS',
    form: {
      name: 'tu nombre',
      name_ph: 'Juan Pérez',
      email: 'tu correo',
      email_ph: 'nombre@empresa.com',
      details: 'detalles del proyecto',
      details_ph: 'Cuéntame los detalles y agendamos una reunión online.',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      sent: 'Mensaje enviado. Gracias.',
    },

    nav: ['Acerca de', 'Capacidades', 'Proyectos', 'Contacto'],
    menu: 'Menú',
    back_to_top: 'Volver arriba ↑',
    footer_prefix: 'Diseñada y construida por ',
    resume: 'CV',
    resumeUrl: '/resume-es.pdf',
  },

  en: {
    role: 'Full-Stack Web Developer',
    located: 'Barquisimeto, Venezuela · Remote',
    available: 'AVAILABLE WORLDWIDE · REMOTE',
    intro:
      "I build scalable, user-centered applications. I design experiences that adapt to any environment and stay useful even when the world loses connectivity.",
    cta_work: 'View selected work',
    cta_talk: "Let's talk",

    section_about: 'about',
    about_heading:
      'A developer who thinks about the people using the app — not just the code.',
    stats: [
      { value: '5+', label: 'PROJECTS SHIPPED' },
      { value: '3y', label: 'WRITING CODE' },
      { value: '100%', label: 'USER FOCUSED' },
      { value: '∞', label: 'COFFEE CONSUMED' },
    ],
    pillars: [
      {
        id: '01',
        title: 'Resilient by design',
        body: "I craft experiences that adapt to whoever uses them: fast on any device and able to keep working even when the connection drops. Technology shouldn't be a privilege.",
      },
      {
        id: '02',
        title: 'Scalable',
        body: 'Clean architecture, strong typing, well-modeled databases. I ship systems that grow with real users, not just demoes.',
      },
      {
        id: '03',
        title: 'Goal-centered',
        body: 'I turn business goals into products. I ask the right questions, communicate clearly, and treat your launch like my own.',
      },
    ],
    education: {
      y: 'EDUCATION',
      degree: 'Computer Engineering',
      place: 'UCLA · Barquisimento, Venezuela',
      meta: 'Expected graduation: 2028',
    },

    section_capabilities: 'capabilities',
    capabilities: [
      { id: '01', title: 'Frontend', items: ['Vue.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'] },
      { id: '02', title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { id: '03', title: 'Databases', items: ['Supabase', 'PostgreSQL', 'MySQL', 'SQL'] },
      { id: '04', title: 'Tooling', items: ['Git', 'GitHub', 'Docker', 'WSL2'] },
    ],
    marquee: ['BUILDING FAST', 'RECOGNIZEABLE WEBSITES'],
    signature_star: '✳',

    section_work: 'selected work',
    work_period: '2024 — 2026',
    projects: [
      {
        id: '01',
        slug: 'centro-de-acopio',
        title: 'Centro de Acopio',
        category: 'HUMANITARIAN / NGO',
        year: '2026',
        body: 'Desktop app to automate inventory and track the distribution of humanitarian aid at collection centers.',
        repo: 'https://github.com/JStarWave84/control-centro-de-acopio-ftr',
        org: 'Fundación Tejiendo Redes (Volunteer) — Barquisimeto, Venezuela',
        period: 'June 2026 – July 2026',
        stack: ['Vue 3', 'Vite', 'Tailwind CSS 4', 'Tauri v2 (Rust)', 'SQLite', 'Supabase + Auth'],
        detail: [
          'Secure desktop application to automate inventory management and track the distribution of humanitarian aid at local collection centers.',
          'Local relational database to manage resource allocation.',
          'Reduced errors in manual supply logging and optimized report generation.',
        ],
      },
      {
        id: '02',
        slug: 'campus-wallet',
        title: 'Campus Wallet',
        category: 'TRANSPORT / STUDENT',
        year: '2025',
        body: 'University transport PWA: rechargeable virtual wallet and QR payments at access points.',
        repo: 'https://github.com/JStarWave84/app-colaboracion-transporte-pwa',
        org: 'UCLA, Student Center — Barquisimeto, Venezuela',
        period: 'December 2025 – March 2026',
        stack: [
          'Vue 3',
          'Vite',
          'Tailwind CSS 4',
          'TypeScript',
          'Pinia',
          'Supabase',
          'Firebase',
          'vue-qrcode-reader',
          'PWA (vite-plugin-pwa)',
        ],
        detail: [
          'PWA to automate transport fees through rechargeable virtual wallets and QR identification.',
          'Secure endpoints for payments and scanning, removing the reliance on cash.',
          'Serving thousands of students and speeding up boarding times.',
        ],
      },
      {
        id: '03',
        slug: 'sistema-gem',
        title: 'Sistema GEM',
        category: 'HEALTH / HACKATHON',
        year: '2024',
        body: 'Prototype to manage and audit the distribution of chronic medication in the Santos Luzardo community.',
        repo: 'https://github.com/JStarWave84/Hackathon-Sistema-GEM',
        org: 'Barquisimeto Consultative Council Hackathon — Barquisimeto, Venezuela',
        period: 'September 2024 – October 2024',
        stack: ['Vue 3', 'Vite', 'Bootstrap 5', 'Supabase', 'SweetAlert2', 'vue-router'],
        detail: [
          'An information system prototype to manage and audit chronic medication distribution for the Santos Luzardo community.',
          'Database schemas and tracking logic designed under tight hackathon constraints.',
          'Solutions to complex resource distribution challenges.',
        ],
      },
    ],
    projectCta: 'View project',
    projectView: 'View case',
    backToHome: 'Back',
    section_detail: 'Details',
    viewRepo: 'View code on GitHub',
    notFound: 'Project not found.',

    section_contact: 'contact',
    contact_heading: "Let's build something.",
    contact_note: 'Have an idea in mind? Tell me about it. I reply to every serious request within 24 hours.',
    whatsapp_label: 'WHATSAPP ONLY · LET\u2019S CREATE SOMETHING GREAT',
    form: {
      name: 'your name',
      name_ph: 'John Doe',
      email: 'your email',
      email_ph: 'name@company.com',
      details: 'project details',
      details_ph: 'Write the details and we can book an online meeting.',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Message sent. Thank you.',
    },

    nav: ['about', 'capabilities', 'work', 'contact'],
    menu: 'Menu',
    back_to_top: 'Back to top ↑',
    footer_prefix: 'Designed & built by ',
    resume: 'Résumé',
    resumeUrl: '/resume-en.pdf',
  },
}

const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
const lang = ref(stored === 'en' ? 'en' : 'es')
const sectionOrder = ['about', 'capabilities', 'work', 'contact']

function toggleLang() {
  lang.value = lang.value === 'es' ? 'en' : 'es'
  if (typeof localStorage !== 'undefined') localStorage.setItem('lang', lang.value)
  if (typeof document !== 'undefined') document.documentElement.lang = lang.value
}

const t = computed(() => messages[lang.value])

function getProjectBySlug(slug) {
  return messages[lang.value].projects.find((p) => p.slug === slug) || null
}

export function useI18n() {
  return { lang, t, toggleLang, sectionOrder, getProjectBySlug }
}