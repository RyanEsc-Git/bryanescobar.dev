import type { Project } from "@/types";

export const climatech: Project = {
  slug: "climatech",
  title: "ClimaTech — Sitio público y sistema de operación",
  summary:
    "Dos aplicaciones para una empresa de climatización, electricidad y videovigilancia: la landing que trae clientes nuevos y el panel interno donde se manejan citas, cotizaciones, cobros, inventario y planilla. Todo sobre Firebase, sin servidor propio que mantener.",
  year: 2026,
  role: "Diseño, desarrollo y despliegue (proyecto completo)",
  client: "ClimaTech Servicios y Mantenimiento · La Unión, El Salvador",
  stack: ["Astro", "React", "TypeScript", "Firebase", "Firestore", "Vercel"],
  cover: "/projects/cover-climatech.png",
  screenshot: "/projects/shot-climatech.png",
  screenshotAlt:
    "Inicio de la landing de ClimaTech: titular de servicios, tarjeta de cotización por escrito y franja de cifras del negocio",
  coverAlt:
    "Portada del proyecto ClimaTech: sitio público y sistema interno de operación",
  featured: true,
  order: 1,
  status: "production",
  links: {
    live: "https://www.climatechinfo.com",
  },
  metrics: [
    { label: "Aplicaciones", value: "2 · landing y panel" },
    { label: "Módulos del panel", value: "7" },
    { label: "Costo de infraestructura", value: "$0 / mes" },
  ],
  overview: [
    "ClimaTech es una empresa salvadoreña de La Unión que instala y mantiene aire acondicionado, hace instalaciones eléctricas y monta cámaras de seguridad. Son distribuidores autorizados de Midea, y su forma de trabajar tiene una regla fija: visita de diagnóstico sin costo y cotización por escrito antes de empezar.",
    "El encargo fueron dos cosas distintas con un solo dueño. Hacia afuera, un sitio que explique los servicios, muestre trabajos reales y lleve a pedir una cotización. Hacia adentro, un panel donde el dueño y los técnicos manejen la operación: citas, clientes, cotizaciones, cobros, gastos, inventario y planilla, más las solicitudes que entran desde la web.",
  ],
  problem: [
    "El negocio entero vivía en WhatsApp. Las citas se acordaban por mensaje, los cobros se recordaban de memoria y la planilla se calculaba al final de la semana repasando conversaciones. No había página web: la empresa existía en redes sociales y nada más.",
    "Eso traía los tres problemas que trae siempre. Cobros que se olvidan porque nadie los anotó, citas cruzadas porque dos personas agendaron el mismo día, y la duda constante de cuánto se le debe a cada técnico. Ninguno es un desastre por separado; juntos son una empresa que no puede crecer sin perder plata.",
    "Hacia afuera el costo era distinto pero igual de concreto: alguien que busca quién le instale un aire acondicionado en La Unión no encontraba nada que comparar, ni precios, ni trabajos, ni una forma clara de pedir una cotización.",
  ],
  challenge: [
    "Montar la seguridad sin backend propio. Todo corre en Firebase, así que no hay un servidor donde validar permisos: las reglas de Firestore son la única frontera entre un técnico y los datos que no le tocan.",
    "Recibir el formulario de contacto desde una landing estática, que por definición no tiene dónde ejecutar código al recibir un envío.",
    "Convertir fotos tomadas con teléfono y enviadas por WhatsApp —tamaños, calidades y encuadres distintos— en un portafolio de trabajos que se viera parejo y cargara rápido.",
    "Servir a dos públicos opuestos: un visitante que llega sin saber nada de la empresa y un técnico que entra todos los días a trabajar.",
  ],
  solution: [
    "Separé el proyecto en dos aplicaciones con su propio subdominio. La landing es Astro y sale del build como HTML estático: nada que ejecutar, carga inmediata y buena indexación. El panel es una aplicación React aparte, que puede ser pesada porque la usan cuatro personas que ya saben a qué entran.",
    "La seguridad quedó en las reglas de Firestore. Los perfiles se movieron a `usuarios/{uid}`, con una migración automática que corrige las fichas viejas y borra las duplicadas; una cuenta sin perfil no tiene acceso a nada, y administrador y técnico ven cosas distintas.",
    "Crear usuarios desde el panel tenía una trampa: hacerlo con la instancia normal de Firebase Auth deja al administrador con la sesión del usuario recién creado. Se resuelve con una segunda instancia de Auth dedicada a eso. Y si falla el guardado del rol, la cuenta se borra en el mismo paso, para no dejar cuentas huérfanas sin permisos.",
    "El formulario público escribe directo en Firestore por su API REST. La fecha la pone el servidor, no el navegador, así que nadie puede falsificarla, y una condición en las reglas impide sobrescribir una solicitud existente. El mensaje aparece al instante en la sección «Solicitudes» del panel.",
    "Las fotos del cliente se procesaron por lote con Python y Pillow: redimensionado, compresión y recorte del espacio en blanco sobrante. Con el material ya parejo, rediseñé la landing para aprovechar el ancho de pantalla —franja de cifras, beneficios y proceso lado a lado— en lugar de una columna angosta con mucho vacío.",
  ],
  architecture: [
    "Astro 4 — landing pública generada como HTML estático",
    "React 18 + Vite 5 — panel administrativo en subdominio aparte",
    "Firebase Authentication — sesión y roles de administrador y técnico",
    "Firestore + reglas de seguridad — datos y control de acceso en una sola capa",
    "API REST de Firestore — el formulario público escribe sin backend",
    "Vercel — dos proyectos, despliegue automático con cada push",
    "Python + Pillow — procesado por lote de las fotos de los trabajos",
  ],
  technologies: [
    { name: "Astro", role: "Landing estática: HTML generado en el build, sin JavaScript de framework" },
    { name: "React + Vite", role: "Panel administrativo, como aplicación independiente" },
    { name: "Firebase Auth", role: "Inicio de sesión y separación de roles" },
    { name: "Reglas de Firestore", role: "La capa de seguridad del sistema, al no haber servidor propio" },
    { name: "Firestore", role: "Base de datos de citas, clientes, cotizaciones, cobros, gastos, inventario y planilla" },
    { name: "Vercel", role: "Despliegue de las dos aplicaciones desde el mismo repositorio" },
    { name: "Pillow", role: "Redimensionado y compresión de las fotos de los trabajos" },
  ],
  features: [
    {
      title: "Catálogo Midea",
      description:
        "Equipos minisplit de 12.000 a 36.000 BTU, en 110 V y 220 V, con sus fichas y la garantía que los respalda.",
    },
    {
      title: "Solicitudes desde la web",
      description:
        "El formulario público escribe en la base de datos y la solicitud aparece de inmediato en el panel.",
    },
    {
      title: "Citas y clientes",
      description:
        "Agenda de visitas y ficha de cada cliente con su historial de trabajos.",
    },
    {
      title: "Cotizaciones y cobros",
      description:
        "Cotización por escrito con materiales, mano de obra y tiempo, y seguimiento de lo cobrado y lo pendiente.",
    },
    {
      title: "Inventario y gastos",
      description:
        "Control de equipos y materiales, y registro de los gastos de cada trabajo.",
    },
    {
      title: "Planilla",
      description:
        "Cálculo de lo que corresponde a cada técnico, sin repasar conversaciones de WhatsApp.",
    },
    {
      title: "Roles separados",
      description:
        "Administrador y técnico ven y pueden hacer cosas distintas, aplicado en las reglas de la base de datos.",
    },
  ],
  process: [
    "Levantamiento — Entender cómo se llevaba el negocio por WhatsApp y qué se perdía en el camino.",
    "Arquitectura — Decidir dos aplicaciones separadas y qué iba en cada una, antes de escribir código.",
    "Landing — Estructura, contenido y diseño del sitio público, con el camino hacia la cotización como único objetivo.",
    "Material — Procesado por lote de las fotos del cliente y rediseño del sitio con el material ya parejo.",
    "Panel — Los siete módulos de operación, sobre el modelo de datos de Firestore.",
    "Seguridad — Reglas de Firestore, migración de perfiles a `usuarios/{uid}` y creación de usuarios sin perder la sesión del administrador.",
    "Despliegue — Dos proyectos en Vercel, dominio y correo corporativo, con publicación automática en cada push.",
  ],
  decisions: [
    {
      title: "Dos aplicaciones en lugar de una",
      body: "Habría sido más simple hacer una sola aplicación React con rutas públicas y privadas. Serían peores las dos: la landing cargaría un framework que no necesita y perdería velocidad e indexación, justo lo que más le importa a una página que debe aparecer cuando alguien busca aire acondicionado en La Unión. Separarlas deja que cada una se optimice para lo suyo, al costo de mantener dos despliegues.",
    },
    {
      title: "Firebase en vez de un servidor propio",
      body: "Ya había desplegado sistemas en un VPS con nginx y PM2, y sé lo que cuesta sostenerlo. Para un negocio de cuatro usuarios, ese mantenimiento recae en alguien que no es técnico en cuanto yo no esté. Firebase elimina el servidor de la ecuación y el plan gratuito cubre la operación completa, con una contrapartida que acepté a conciencia: la seguridad deja de estar en código que controlo y pasa a unas reglas declarativas que hay que escribir con mucho más cuidado.",
    },
    {
      title: "No poner precios en el sitio",
      body: "Es la pregunta que todo cliente hace primero y la tentación es contestarla con una tabla. Pero el negocio trabaja con diagnóstico y cotización por escrito, porque cada instalación depende del espacio. Publicar precios habría obligado a inventar rangos que no se pueden sostener. En su lugar, todo el sitio empuja a un solo botón: «Cotizar».",
    },
    {
      title: "No inventar contenido",
      body: "Un sitio nuevo se ve vacío, y la salida fácil son reseñas de relleno, cifras redondas y modelos de catálogo que nadie vendió. No hay ninguna: las fotos de proyectos son trabajos reales del equipo y cada cifra la confirmó el cliente. Un sitio que promete lo que la empresa no hace genera una primera visita y ninguna segunda.",
    },
    {
      title: "Dejar fuera Firebase Storage",
      body: "Era la opción natural para las fotos, pero obliga a salir del plan gratuito. Con un volumen de imágenes que cambia pocas veces al año, servirlas desde el propio despliegue cuesta cero y rinde igual. Si el catálogo crece hasta necesitar carga desde el panel, el cambio está acotado a esa pieza.",
    },
  ],
  results: [
    "Las dos aplicaciones están en producción y cuatro personas usan el panel a diario para la operación del negocio.",
    "La empresa pasó de existir solo en redes sociales a tener un sitio propio donde se ven los servicios, los trabajos reales y el catálogo Midea.",
    "Los cobros, los gastos y la planilla dejaron de depender de la memoria y de repasar conversaciones.",
    "Las solicitudes del formulario entran directo al panel, aunque WhatsApp sigue siendo el canal por el que llega la mayoría de los clientes.",
    "La infraestructura cuesta cero al mes: no hay servidor que mantener ni que pagar.",
  ],
  learned: [
    "Sin backend propio, las reglas de la base de datos son el sistema de seguridad entero. Es menos código y mucha más responsabilidad: un error en una regla no se manifiesta como un fallo, sino como alguien viendo datos que no le tocan, en silencio.",
    "El contenido real llega en el estado en el que vive, no en el que uno esperaba. Las fotos del cliente eran de WhatsApp, y procesarlas fue trabajo de desarrollo tanto como escribir la interfaz: sin eso, el sitio se veía improvisado por más cuidado que tuviera el código.",
    "Decidir qué no construir resultó tan importante como lo construido. No poner precios, no inventar reseñas y no usar Storage fueron decisiones de producto, y cada una se sostiene en cómo trabaja el negocio de verdad.",
  ],
};
