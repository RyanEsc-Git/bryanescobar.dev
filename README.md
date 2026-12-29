# bryanescobar.dev

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Versión](https://img.shields.io/badge/versión-1.7.4-2563EB?style=flat)
![Idiomas](https://img.shields.io/badge/idiomas-ES%20·%20EN-2563EB?style=flat)
![Contenido](https://img.shields.io/badge/contenido-©%20Bryan%20Escobar-27272A?style=flat)

Portafolio web profesional de **Bryan Escobar** — Software Development · Web Applications · Automation.

No es un CV en línea: es una demostración de criterio de producto, capacidad técnica y resolución de problemas, con casos de estudio que explican el problema, la arquitectura y las decisiones detrás de cada sistema.

El sitio está **completo en español e inglés**, con rutas propias por idioma (`/es`, `/en`), hreflang y CV en los dos idiomas.

---

## Índice

- [Stack](#stack)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación local](#instalación-local)
- [Variables de entorno](#variables-de-entorno)
- [Cómo editar el contenido](#cómo-editar-el-contenido)
- [Idiomas](#idiomas)
- [El CV](#el-cv)
- [Sistema de diseño](#sistema-de-diseño)
- [SEO y accesibilidad](#seo-y-accesibilidad)
- [Imágenes del proyecto](#imágenes-del-proyecto)
- [Uso del código](#uso-del-código)
- [Despliegue en Vercel](#despliegue-en-vercel)
- [Troubleshooting](#troubleshooting)
- [Historial de versiones](#historial-de-versiones)

---

## Stack

| Área | Tecnología | Rol |
|---|---|---|
| Framework | Next.js 16 (App Router) | Routing, SSG, metadata, Server Components |
| UI | React 19 | Componentes y composición |
| Lenguaje | TypeScript 5 | Tipado y mantenibilidad |
| Estilos | Tailwind CSS 4 | Design tokens y responsive |
| Iconos | lucide-react + SVG propios | Iconografía consistente |
| Validación | Zod | Validación del formulario en el servidor |
| Email | Resend (vía fetch) | Recepción de mensajes de contacto |
| Analítica | Vercel Analytics + Speed Insights | Métricas esenciales |
| Deploy | Vercel | CI/CD y hosting |

**Decisiones deliberadas:**

- **Sin librería de animación.** El efecto de entrada usa `IntersectionObserver` + CSS (`components/ui/reveal.tsx`), respeta `prefers-reduced-motion` y no agrega peso al bundle.
- **Contenido en TypeScript, no MDX.** Los casos de estudio son objetos tipados en `content/`. Se editan como texto, pero el compilador avisa si falta un campo. MDX entra cuando llegue el blog.
- **Sin base de datos.** V1 no la necesita; agregarla sin un requisito real solo suma complejidad.

---

## Estructura del proyecto

```
bryanescobar.dev/
│
├── app/
│   ├── [locale]/                   Todo el sitio, una vez por idioma
│   │   ├── layout.tsx              Layout raíz, metadata, hreflang y JSON-LD
│   │   ├── page.tsx                Home
│   │   ├── not-found.tsx           404 interna (un slug que no existe)
│   │   ├── opengraph-image.tsx     Card social generada
│   │   ├── about/ · experience/ · contact/
│   │   └── projects/
│   │       ├── page.tsx            Listado
│   │       └── [slug]/             Case Study + su Open Graph
│   ├── global-not-found.tsx        404 de las rutas que no existen
│   ├── globals.css                 Design tokens y utilidades
│   └── sitemap.ts / robots.ts      SEO técnico
│
├── proxy.ts                        Manda /about a /es/about (antes middleware)
│
├── components/
│   ├── layout/                     Navbar, Footer y selector de idioma
│   ├── sections/                   Secciones de la Home y la ventana developer.ts
│   ├── pixel/                      Avatar 8-bit, monte Fuji y 404 Runner
│   ├── projects/                   Tarjetas y bloques de Case Study
│   └── ui/                         Botones, reveal, iconos y banderas
│
├── content/
│   ├── index.ts                    Entrada única: getUI(locale), getProjects(locale)...
│   └── es/ · en/
│       ├── ui.ts                   Textos de interfaz
│       ├── profile.ts              Hero, About, stack, proceso, experiencia
│       └── projects/               Un archivo por caso de estudio
│
├── config/site.ts                  Nombre, enlaces, correo, navegación
├── lib/
│   ├── i18n.ts                     Idiomas y rutas con prefijo
│   ├── page-params.ts              Valida el idioma de la URL
│   └── metadata.ts · utils.ts · actions/
├── types/                          Modelos de datos
└── public/                         Imágenes, portadas y los dos CV
```

---

## Instalación local

```bash
npm install
```

```bash
npm run dev
```

Luego abre <http://localhost:3000>.

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build |
| `npm run lint` | ESLint |
| `npm run cv` | Regenera el CV en PDF |
| `npm run cover` | Genera la portada de marca de un proyecto |

---

## Variables de entorno

Copia `.env.example` a `.env.local` y completa lo que necesites. Todas son **opcionales**: sin ellas el sitio funciona igual, pero el formulario de contacto responde pidiendo que te escriban al correo directamente.

| Variable | Para qué sirve |
|---|---|
| `RESEND_API_KEY` | Habilita el envío real del formulario |
| `CONTACT_EMAIL_TO` | Correo donde llegan los mensajes |
| `CONTACT_EMAIL_FROM` | Remitente que aparece en el correo |

<details>
<summary><strong>Dejar el formulario enviando de verdad</strong></summary>

Resend **exige un dominio verificado** para enviar: no se puede mandar desde
una dirección cualquiera. Como el dominio ya vive en Vercel, los registros se
agregan ahí mismo.

1. Cuenta en [resend.com](https://resend.com).
2. **Domains → Add Domain → `bryanescobar.dev`**.
3. Resend devuelve unos registros (un `MX` y dos o tres `TXT`). Se copian tal
   cual en **Vercel → el proyecto → Domains → `bryanescobar.dev` → DNS
   Records**. La verificación tarda unos minutos.
4. **API Keys → Create API Key**, permiso de envío. Se copia una sola vez.
5. En **Vercel → Settings → Environment Variables**, las tres variables para
   *Production*.
6. **Redeploy.** Las variables se leen al construir, así que sin un despliegue
   nuevo el formulario sigue igual.

No hace falta crear un buzón para `contacto@bryanescobar.dev`: esa dirección
solo se usa para enviar. Las respuestas van al correo de quien escribió,
porque la Server Action manda su dirección en `reply_to`.

Si algo falla, el visitante ve un mensaje pidiéndole que escriba al correo
directo y el motivo real queda en los logs del proyecto en Vercel.

</details>

<details>
<summary><strong>Cómo se frena el spam del formulario</strong></summary>

Dos filtros en la Server Action, los dos invisibles para quien escribe de
verdad: no hay casillas que marcar ni acertijos que resolver.

| Filtro | Qué hace |
| --- | --- |
| Campo trampa | Un input `referencia` que existe en el HTML pero vive fuera de la pantalla, fuera del tabulador y fuera de los lectores de pantalla. Una persona no lo ve; un bot que lee el HTML lo rellena. El nombre evita a propósito cualquier dato de perfil del navegador (empresa, dirección, teléfono): Chrome rellenaría esos aunque estén ocultos |
| Filtro de tiempo | Descarta lo que llega en menos de 3 segundos desde que se abrió la página. Nadie escribe nombre, correo, asunto y mensaje tan rápido. El navegador mide la duración y manda ese número ya hecho: si mandara la hora de apertura, el servidor tendría que restarla contra su propio reloj y el filtro fallaría con cualquiera cuyo reloj vaya desfasado |

Cuando uno de los dos salta, el formulario responde **exactamente lo mismo que
en un envío bueno** y no manda el correo. Es deliberado: si el bot viera un
error sabría qué lo delató y volvería corregido. El motivo queda en los logs
de Vercel (`Formulario de contacto descartado: ...`), que el bot no ve.

El correo sale en texto plano, sin HTML, así que lo que escriba quien envía
nunca se interpreta como marcado.

</details>

---

## Cómo editar el contenido

Todo el texto del sitio vive en `content/`. **No hace falta tocar los componentes.**

Cada cambio de texto se hace **dos veces**, una por idioma: `content/es/` y `content/en/`.

| Quiero cambiar... | Archivo |
|---|---|
| Nombre, correo, GitHub, LinkedIn, rutas de los CV | `config/site.ts` |
| Botones, títulos de sección, menú, mensajes del formulario | `content/<idioma>/ui.ts` |
| Titular del Hero, About, stack, proceso, experiencia, educación, certificaciones | `content/<idioma>/profile.ts` |
| Un caso de estudio | `content/<idioma>/projects/<proyecto>.ts` |
| Agregar un proyecto nuevo | Crear el archivo en los dos idiomas y registrarlo en cada `projects/index.ts` |

> El español es la referencia: `content/es/ui.ts` define la forma del diccionario y TypeScript marca error si al inglés le falta una clave. Una etiqueta no se puede quedar vacía sin que el build avise.

<details>
<summary><strong>Agregar un proyecto nuevo, paso a paso</strong></summary>

1. Copia `content/es/projects/sgtt.ts` como `content/es/projects/mi-proyecto.ts`, y haz lo mismo dentro de `content/en/projects/`.
2. Cambia `slug`, `title` y el resto de campos. TypeScript avisa si falta alguno. **El `slug` tiene que ser idéntico en los dos idiomas**: es lo que deja que el selector salte de `/es/projects/x` a `/en/projects/x` sin perder la página.
3. Pon la portada en `public/projects/cover-mi-proyecto.png` y la captura en `shot-mi-proyecto.png`; apunta `cover` y `screenshot` a esas rutas.
4. Regístralo en los dos `projects/index.ts`:

```ts
import { miProyecto } from "./mi-proyecto";

export const projects: Project[] = [idInventory, tallerTonyLanding, sgtt, distribuidoraHuevos, miProyecto].sort(
  (a, b) => a.order - b.order,
);
```

5. Listo: aparece en la Home, en `/projects`, en el sitemap y con su propia card social.

</details>

---

## Idiomas

El sitio vive bajo `/es` y `/en`. Las dos versiones son el sitio completo: mismas páginas, mismos proyectos, mismas URLs salvo el prefijo.

| Pieza | Qué hace |
|---|---|
| `proxy.ts` | Manda `/about` a `/es/about`. Los enlaces compartidos antes del bilingüe siguen funcionando, y si el navegador pide inglés se respeta en la primera visita |
| `lib/i18n.ts` | Lista de idiomas, `localePath()` y `stripLocale()` |
| `app/[locale]/layout.tsx` | `<html lang>`, `hreflang` y el Open Graph de cada idioma |
| `lib/page-params.ts` | Valida el idioma de la URL: `/fr/about` termina en 404, no en una página a medias |
| `components/layout/language-switcher.tsx` | El interruptor ES / EN del menú |

Tres decisiones que vale la pena conocer antes de tocar esto:

- **El selector es un enlace, no un botón.** Lleva a la misma página en el otro idioma, así que se puede abrir en otra pestaña, Google lo sigue y funciona sin JavaScript.
- **Los slugs no se traducen.** `/es/projects/sgtt-sistema-gestion-taller` y `/en/projects/sgtt-sistema-gestion-taller` son la misma página en dos idiomas; por eso el selector nunca pierde dónde estabas.
- **Las banderas son SVG, no emoji.** Windows no trae glifo para 🇸🇻 ni 🇺🇸 y los dibuja como las letras "SV" y "US". Viven en `components/ui/flags.tsx`.

El formulario de contacto manda el idioma en un campo oculto: la Server Action corre en el servidor, no ve la URL, y los errores de validación tienen que volver en el idioma que se está leyendo.

---

## El CV

El CV en PDF se **genera desde código**, no se edita a mano. Así siempre coincide con lo que dice el portafolio. Hay uno por idioma y el botón del menú enlaza al que toca.

```bash
npm run cv          # los dos idiomas
npm run cv -- en    # solo uno
```

| Archivo | Qué contiene |
|---|---|
| `scripts/cv-data.js` | El contenido en los dos idiomas: perfil, experiencia, educación, certificaciones, habilidades |
| `scripts/generate-cv.js` | La maquetación (tipografía, márgenes, colores), la misma para ambos |
| `public/resume/CV-Bryan-Escobar.pdf` | El resultado en español |
| `public/resume/CV-Bryan-Escobar-EN.pdf` | El resultado en inglés |

**Para actualizarlo:** edita `scripts/cv-data.js`, ejecuta `npm run cv` y listo. Poniendo `telefono: null` se omite el teléfono del documento. Los datos de contacto se comparten entre los dos idiomas: se escriben una sola vez.

Diseño pensado para leerse e imprimirse: una página, fondo blanco, texto seleccionable (lo leen los sistemas ATS de las empresas) y el mismo azul de acento del sitio.

El generador cuenta las páginas del PDF y **avisa por consola si se desborda a una segunda**. Si sale ese aviso, hay que recortar viñetas en `scripts/cv-data.js`: el CV está pensado para una sola página.

---

## Portadas de proyecto

Cada caso de estudio tiene una portada de marca de 1600 × 1000 en `public/projects/cover-<slug>.png`. Las nuevas se generan desde código:

```bash
npm run cover                 # todas las definidas
npm run cover -- climatech    # solo una
```

La definición de cada portada —color de acento, título, subtítulo y stack— vive en `scripts/generate-cover.js`. El texto se dibuja como SVG y `sharp` lo rasteriza.

Las portadas de `sgtt`, `taller-tony`, `distribuidora` e `id-inventory` se hicieron antes que el script y no están definidas ahí: sus PNG son los buenos.

La **captura real del producto** (`shot-<slug>.png`) es otra cosa y no se genera: sale de `material/<slug>/`, con las reglas de `material/LEEME.md`.

---

## Sistema de diseño

Los tokens viven en `app/globals.css` dentro del bloque `@theme`. Cambiar un color ahí lo cambia en todo el sitio.

| Uso | Token | Hex |
|---|---|---|
| Fondo principal | `--color-bg` | `#09090B` |
| Superficies | `--color-surface` | `#111113` |
| Texto principal | `--color-fg` | `#FAFAFA` |
| Texto secundario | `--color-muted` | `#A1A1AA` |
| Bordes | `--color-border` | `#27272A` |
| Acento | `--color-accent` | `#2563EB` |

Tipografía: **Geist** para interfaz y **Geist Mono** para código, etiquetas y datos.

Utilidades propias: `container-page`, `label-mono`, `surface-card`, `hero-glow`, `grid-lines`.

---

## SEO y accesibilidad

- Metadata única por ruta e idioma, con canonical, `hreflang` (incluido `x-default`), Open Graph y Twitter Card.
- Imágenes Open Graph generadas en build (`opengraph-image.tsx`), una general y una por proyecto.
- JSON-LD: `Person`, `WebSite` y `CreativeWork` en cada caso de estudio.
- `sitemap.xml` con las dos versiones de cada página y sus alternativas declaradas; `robots.txt` generado desde el contenido real.
- HTML semántico, `H1` único por página, skip link, navegación completa por teclado y focus visible.
- `prefers-reduced-motion` respetado en todas las animaciones.

---

## Imágenes del proyecto

Cada proyecto usa dos imágenes, ambas en `public/projects/`:

| Archivo | Dónde aparece |
|---|---|
| `cover-<proyecto>.png` | Portada de marca en la tarjeta (listado y Home) |
| `shot-<proyecto>.png` | Captura real del producto, dentro del caso de estudio |

Se referencian desde los campos `cover` y `screenshot` del archivo de contenido. Si un proyecto no tiene `screenshot`, el caso de estudio usa su portada.

> **Al reemplazar una imagen, cámbiale el nombre.** Si mantienes el mismo nombre, los navegadores siguen mostrando la versión anterior desde su caché. Renombrar el archivo (`cover-sgtt.png` → `cover-sgtt-v2.png`) fuerza la descarga de la nueva.

El material sin procesar —capturas originales, videos, fotos— vive en `material/`, que está fuera del control de versiones.

---

## Uso del código

Este repositorio es público para que se pueda revisar cómo está construido el portafolio.

El **código** está disponible como referencia: úsalo para aprender, inspirarte o resolver un problema parecido.

El **contenido** no: textos, casos de estudio, imágenes, fotografías, el CV y la identidad visual son personales y no están licenciados para su reutilización. Si te sirve la estructura, quédate con ella y pon lo tuyo dentro.

---

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En <https://vercel.com> → **Add New → Project** → importa el repositorio.
3. Vercel detecta Next.js solo; no hay que configurar el build.
4. Agrega las variables de entorno si vas a usar el formulario.
5. **Deploy**.
6. En **Settings → Domains**, conecta `bryanescobar.dev` y sigue las instrucciones de DNS.

Después de conectar el dominio, verifica que `siteConfig.url` en `config/site.ts` coincida con él: de ahí salen el canonical, el sitemap y las cards sociales.

---

## Troubleshooting

<details>
<summary><strong>El formulario dice "aún no está configurado"</strong></summary>

Falta `RESEND_API_KEY`. Es el comportamiento esperado sin la clave. Agrégala en `.env.local` para desarrollo y en las variables de entorno de Vercel para producción.

</details>

<details>
<summary><strong>Cambié un texto y no se ve en el navegador</strong></summary>

Si el servidor de desarrollo está corriendo, guarda el archivo y recarga. Si sigue igual, `Ctrl + Shift + R` para forzar el refresco ignorando la caché.

</details>

<details>
<summary><strong>Error de TypeScript al agregar un proyecto</strong></summary>

El tipo `Project` en `types/index.ts` exige todos los campos del caso de estudio. El error dice exactamente cuál falta. Es intencional: evita publicar casos de estudio a medias.

</details>

<details>
<summary><strong>Error al generar la imagen Open Graph</strong></summary>

El generador (Satori) exige que cada `div` con más de un hijo tenga `display: flex` explícito, y no acepta varios nodos de texto sueltos. Si agregas texto mezclado con variables, únelo en un solo template string.

</details>

<details>
<summary><strong>El build falla por un icono de lucide</strong></summary>

`lucide-react` v1 eliminó los iconos de marca. Los logos de GitHub y LinkedIn viven en `components/ui/icons.tsx` como SVG propios. Cualquier otro logo de marca hay que agregarlo ahí.

</details>

---

## Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 1.7.4 | Diciembre 2026 | El filtro de tiempo del formulario vuelve a servir: el navegador manda la duración ya medida, en vez de una hora que el servidor restaba contra su propio reloj |
| 1.7.3 | Diciembre 2026 | El formulario de contacto frena bots con un campo trampa y un filtro de tiempo, sin pedirle ni un clic más a quien escribe de verdad |
| 1.7.2 | Diciembre 2026 | ClimaTech deja de mostrarse con la portada de marca: el caso de estudio ya enseña la landing real que está en producción |
| 1.7.1 | Diciembre 2026 | ClimaTech sustituye a Distribuidora en los dos CV: es trabajo de cliente y en producción, y el CV sigue siendo de una página |
| 1.7.0 | Diciembre 2026 | ClimaTech: caso de estudio completo en los dos idiomas, primer proyecto con enlace al sitio en vivo, y script para generar las portadas de marca |
| 1.6.2 | Noviembre 2026 | ID Inventory entra en los dos CV como trabajo más reciente, y el generador avisa si el PDF se desborda a una segunda página |
| 1.6.1 | Noviembre 2026 | Dominio propio en el CV y pasos para dejar el formulario enviando con un dominio verificado |
| 1.6.0 | Noviembre 2026 | Certificaciones y reconocimientos: tres cursos de Cisco Networking Academy y el 2.º lugar del Rally Latinoamericano de Innovación, en el sitio y en los dos CV |
| 1.5.0 | Octubre 2026 | Paisaje del Fuji redibujado con paleta de atardecer, cerezos y bosque; la ventana developer.ts se puede minimizar, ampliar y cerrar; cinta de capacidades en movimiento |
| 1.4.0 | Octubre 2026 | Sitio bilingüe ES / EN completo: rutas por idioma, selector con banderas, hreflang, sitemap de los dos idiomas y CV en inglés |
| 1.3.0 | Octubre 2026 | Paisaje 8-bit del monte Fuji en el hero y base para el sitio bilingüe |
| 1.2.0 | Octubre 2026 | Avatar 8-bit propio en hero, About y 404, con mini-juego en la página de error |
| 1.1.0 | Septiembre 2026 | Cuatro casos de estudio (ID Inventory, Taller Tony, SGTT, Distribuidora Escobar), portadas de marca + capturas reales, Instagram, CV generado desde código y repositorio público |
| 1.0.0 | Agosto 2026 | V1 Portfolio Core: Home, About, Projects, Case Studies, Experience, Contact, SEO, Open Graph, accesibilidad y build estático |

---

<div align="center">

**© 2026 Bryan Escobar** · Diseñado y construido por Bryan Escobar

</div>
