/**
 * Contenido del CV en los dos idiomas. Editar aquí y volver a ejecutar:
 *   npm run cv
 *
 * Los PDF se escriben en:
 *   public/resume/CV-Bryan-Escobar.pdf      (español)
 *   public/resume/CV-Bryan-Escobar-EN.pdf   (inglés)
 *
 * Las dos versiones comparten la misma estructura: el generador no sabe de
 * idiomas, solo recibe uno de estos objetos.
 */

const contacto = {
  ubicacion: "El Salvador",
  email: "bryan79escobar@gmail.com",
  // Dejar en null para omitir el teléfono del CV.
  telefono: "+503 6428-9413",
  web: "bryanescobar.dev",
  github: "github.com/RyanEsc-Git",
  linkedin: "linkedin.com/in/bryan-escobar-6a275b179",
};

const es = {
  archivo: "CV-Bryan-Escobar.pdf",
  nombre: "BRYAN ESCOBAR",
  titulo: "Desarrollador de Software · Aplicaciones Web y Automatización",

  meta: {
    title: "CV — Bryan Escobar",
    subject: "Desarrollador de Software · Aplicaciones Web y Automatización",
    keywords:
      "desarrollador de software, full stack, React, Next.js, Node.js, SQL, El Salvador",
  },

  secciones: {
    perfil: "Perfil profesional",
    experiencia: "Experiencia y proyectos",
    educacion: "Educación",
    certificaciones: "Certificaciones y reconocimientos",
    habilidades: "Habilidades técnicas",
    idiomas: "Idiomas",
    stack: "Stack:  ",
  },

  contacto,

  perfil:
    "Estudiante de último año de Ingeniería en Sistemas y Redes Informáticas y desarrollador de software full stack. Desde 2024 construyo aplicaciones web que digitalizan la operación de negocios reales —órdenes de trabajo, inventarios, facturación y cuentas por cobrar— y me hago cargo del ciclo completo: análisis del proceso, desarrollo, despliegue en servidor y mantenimiento. Tres sistemas en producción y en uso diario, el más reciente para un cliente del sector construcción.",

  experiencia: [
    {
      titulo: "ID Inventory — Control de inventario para obra",
      contexto: "Cliente del sector construcción · El Salvador",
      periodo: "2026 — En producción",
      logros: [
        "Auditoría de la base de datos y del modelo de seguridad de un sistema ya en producción: 27 tablas con RLS, 40 políticas y 31 funciones.",
        "Operación sin conexión para bodegueros en obras con cobertura intermitente: cola en IndexedDB con reintentos escalonados e idempotencia garantizada.",
        "Sincronización automática al recuperar señal, con emisión y archivo de los comprobantes correspondientes.",
        "Seis defectos preexistentes detectados y corregidos, verificados en producción, y entrega documentada con manuales de usuario, administración y técnico.",
      ],
      stack: "PWA · Supabase · PostgreSQL · IndexedDB · Service Worker · Vercel",
    },
    {
      titulo: "SGTT — Sistema de Gestión para Taller",
      contexto: "Taller Tony · Proyecto propio",
      periodo: "2026 — En producción",
      logros: [
        "Análisis del proceso operativo del taller, modelado de la base de datos y desarrollo del frontend en React con API REST en Node.js/Express sobre SQLite.",
        "Despliegue en servidor Linux (VPS) con nginx como reverse proxy, HTTPS, PM2 y respaldos automáticos diarios.",
        "Sistema de anulación con auditoría (usuario, fecha y motivo) en lugar de borrado, para conservar la trazabilidad contable.",
      ],
      stack: "React · Node.js · Express · SQLite · JWT · nginx · PM2 · Linux",
    },
    {
      titulo: "Distribuidora de Huevos Escobar — Sistema de ventas e inventario",
      contexto: "Proyecto propio",
      periodo: "2025 — En producción",
      logros: [
        "Ventas, control de inventario y cuentas por cobrar en reemplazo del registro manual diario, con venta, stock y saldo del cliente siempre consistentes entre sí.",
        "Autenticación con JWT y contraseñas cifradas, con roles separados para administración y operación.",
      ],
      stack: "JavaScript (ES Modules) · Node.js · Express · SQLite · JWT · CSS",
    },
  ],

  educacion: [
    {
      institucion: "Universidad Gerardo Barrios",
      titulo: "Ingeniería en Sistemas y Redes Informáticas",
      detalle: "5.º año — próximo a egresar",
    },
    {
      institucion: "Instituto Capitán de Navío DEM César Yanes Urías",
      titulo: "Bachillerato Técnico en Electrónica y Electricidad",
      detalle: "",
    },
  ],

  certificaciones: [
    {
      titulo: "2.º lugar — categoría Impacto Social",
      emisor: "Rally Latinoamericano de Innovación · equipo Limit Not Found",
      fecha: "Oct 2026",
    },
    {
      titulo: "CCNA: Redes Empresariales, Seguridad y Automatización",
      emisor: "Cisco Networking Academy",
      fecha: "Jun 2025",
    },
    {
      titulo: "Dispositivos de Red y Configuración Inicial",
      emisor: "Cisco Networking Academy",
      fecha: "May 2025",
    },
    {
      titulo: "CCNAv7: Introduction to Networks",
      emisor: "Cisco Networking Academy",
      fecha: "Ago 2024",
    },
  ],

  habilidades: [
    {
      area: "Frontend",
      items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS",
    },
    {
      area: "Backend",
      items: "Node.js, Express, REST APIs, Server Actions, JWT, bcrypt",
    },
    { area: "Bases de datos", items: "PostgreSQL, MySQL, SQLite" },
    {
      area: "Infraestructura y herramientas",
      items: "Linux (VPS), nginx, PM2, Git, GitHub, Vercel, VS Code, Postman",
    },
  ],

  idiomas: "Español (nativo) · Inglés intermedio (B1–B2)",
};

const en = {
  archivo: "CV-Bryan-Escobar-EN.pdf",
  nombre: "BRYAN ESCOBAR",
  titulo: "Software Developer · Web Applications & Automation",

  meta: {
    title: "CV — Bryan Escobar",
    subject: "Software Developer · Web Applications & Automation",
    keywords:
      "software developer, full stack, React, Next.js, Node.js, SQL, El Salvador",
  },

  secciones: {
    perfil: "Professional profile",
    experiencia: "Experience and projects",
    educacion: "Education",
    certificaciones: "Certifications and awards",
    habilidades: "Technical skills",
    idiomas: "Languages",
    stack: "Stack:  ",
  },

  contacto,

  perfil:
    "Final-year Computer Systems and Networks Engineering student and full stack software developer. Since 2024 I have been building web applications that digitise how real businesses operate —work orders, inventory, invoicing and accounts receivable— and I own the whole cycle: process analysis, development, server deployment and maintenance. Three systems in production and in daily use, the most recent one for a client in the construction sector.",

  experiencia: [
    {
      titulo: "ID Inventory — Site inventory control",
      contexto: "Client in the construction sector · El Salvador",
      periodo: "2026 — In production",
      logros: [
        "Audit of the database and the security model of a system already in production: 27 tables with RLS, 40 policies and 31 functions.",
        "Offline operation for warehouse staff on sites with patchy coverage: an IndexedDB queue with staggered retries and guaranteed idempotency.",
        "Automatic sync once the signal returns, issuing and filing the matching receipts.",
        "Six pre-existing defects found and fixed, verified in production, and a documented handover with user, administration and technical manuals.",
      ],
      stack: "PWA · Supabase · PostgreSQL · IndexedDB · Service Worker · Vercel",
    },
    {
      titulo: "SGTT — Workshop Management System",
      contexto: "Taller Tony · Personal project",
      periodo: "2026 — In production",
      logros: [
        "Analysed the workshop's operating process, modelled the database and built the React frontend with a Node.js/Express REST API on top of SQLite.",
        "Deployed to a Linux VPS with nginx as a reverse proxy, HTTPS, PM2 and automated daily backups.",
        "Records are voided with an audit trail (user, date and reason) instead of deleted, so the accounting history stays intact.",
      ],
      stack: "React · Node.js · Express · SQLite · JWT · nginx · PM2 · Linux",
    },
    {
      titulo: "Distribuidora de Huevos Escobar — Sales and inventory system",
      contexto: "Personal project",
      periodo: "2025 — In production",
      logros: [
        "Sales, inventory control and accounts receivable in place of the daily paper records, with the sale, the stock and the customer's balance always consistent with each other.",
        "JWT authentication with hashed passwords, and separate roles for administration and day-to-day operation.",
      ],
      stack: "JavaScript (ES Modules) · Node.js · Express · SQLite · JWT · CSS",
    },
  ],

  educacion: [
    {
      institucion: "Universidad Gerardo Barrios",
      titulo: "B.Eng. in Computer Systems and Networks Engineering",
      detalle: "5th year — graduating soon",
    },
    {
      institucion: "Instituto Capitán de Navío DEM César Yanes Urías",
      titulo: "Technical Baccalaureate in Electronics and Electricity",
      detalle: "",
    },
  ],

  certificaciones: [
    {
      titulo: "2nd place — Social Impact category",
      emisor: "Latin American Innovation Rally · team Limit Not Found",
      fecha: "Oct 2026",
    },
    {
      titulo: "CCNA: Enterprise Networking, Security and Automation",
      emisor: "Cisco Networking Academy",
      fecha: "Jun 2025",
    },
    {
      titulo: "Network Devices and Initial Configuration",
      emisor: "Cisco Networking Academy",
      fecha: "May 2025",
    },
    {
      titulo: "CCNAv7: Introduction to Networks",
      emisor: "Cisco Networking Academy",
      fecha: "Aug 2024",
    },
  ],

  habilidades: [
    {
      area: "Frontend",
      items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS",
    },
    {
      area: "Backend",
      items: "Node.js, Express, REST APIs, Server Actions, JWT, bcrypt",
    },
    { area: "Databases", items: "PostgreSQL, MySQL, SQLite" },
    {
      area: "Infrastructure and tools",
      items: "Linux (VPS), nginx, PM2, Git, GitHub, Vercel, VS Code, Postman",
    },
  ],

  idiomas: "Spanish (native) · English, intermediate (B1–B2)",
};

module.exports = { es, en };
