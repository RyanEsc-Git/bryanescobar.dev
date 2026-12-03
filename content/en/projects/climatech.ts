import type { Project } from "@/types";

export const climatech: Project = {
  slug: "climatech",
  title: "ClimaTech — Public site and operations system",
  summary:
    "Two applications for an air conditioning, electrical and security camera company: the landing page that brings in new customers, and the internal panel where appointments, quotes, payments, stock and payroll are handled. All on Firebase, with no server to maintain.",
  year: 2026,
  role: "Design, development and deployment (whole project)",
  client: "ClimaTech Servicios y Mantenimiento · La Unión, El Salvador",
  stack: ["Astro", "React", "TypeScript", "Firebase", "Firestore", "Vercel"],
  cover: "/projects/cover-climatech.png",
  screenshot: "/projects/shot-climatech.png",
  screenshotAlt:
    "Home of the ClimaTech landing page: the services headline, the written-quote card and the strip of business figures",
  coverAlt:
    "Cover of the ClimaTech project: public site and internal operations system",
  featured: true,
  order: 1,
  status: "production",
  links: {
    live: "https://www.climatechinfo.com",
  },
  metrics: [
    { label: "Applications", value: "2 · landing and panel" },
    { label: "Panel modules", value: "7" },
    { label: "Infrastructure cost", value: "$0 / month" },
  ],
  overview: [
    "ClimaTech is a Salvadoran company in La Unión that installs and services air conditioning, does electrical work and fits security cameras. They are authorised Midea dealers, and the way they work has one fixed rule: a free diagnostic visit and a written quote before anything starts.",
    "The brief was two different things with a single owner. Outward, a site that explains the services, shows real work and leads to a quote request. Inward, a panel where the owner and the technicians run the business: appointments, customers, quotes, payments, expenses, stock and payroll, plus the requests that come in from the website.",
  ],
  problem: [
    "The entire business lived in WhatsApp. Appointments were agreed by message, payments were remembered rather than recorded, and payroll was worked out at the end of the week by scrolling back through conversations. There was no website: the company existed on social media and nowhere else.",
    "That brought the three problems it always brings. Payments forgotten because nobody wrote them down, double-booked appointments because two people agreed the same day, and a standing doubt about how much each technician was owed. None of them is a disaster on its own; together they are a business that cannot grow without losing money.",
    "Outward the cost was different but just as concrete: someone looking for an air conditioning installer in La Unión found nothing to compare — no prices, no past work, and no clear way to ask for a quote.",
  ],
  challenge: [
    "Building the security model with no back end of my own. Everything runs on Firebase, so there is no server to validate permissions on: the Firestore rules are the only boundary between a technician and the data that isn't theirs.",
    "Receiving the contact form on a static landing page, which by definition has nowhere to run code when a submission arrives.",
    "Turning photos taken on a phone and sent over WhatsApp — all different sizes, qualities and framings — into a portfolio of work that looked consistent and loaded fast.",
    "Serving two opposite audiences: a visitor who arrives knowing nothing about the company, and a technician who logs in every day to work.",
  ],
  solution: [
    "I split the project into two applications, each on its own subdomain. The landing is Astro and comes out of the build as static HTML: nothing to execute, instant loading and good indexing. The panel is a separate React application, which can afford to be heavy because four people use it and they already know what they are opening.",
    "Security lives in the Firestore rules. Profiles moved to `usuarios/{uid}`, with an automatic migration that fixes the old records and removes the duplicates; an account with no profile has access to nothing, and administrators and technicians see different things.",
    "Creating users from the panel had a trap in it: doing so through the normal Firebase Auth instance leaves the administrator logged in as the user they just created. The fix is a second Auth instance dedicated to that. And if saving the role fails, the account is deleted in the same step, so no orphaned accounts are left behind without permissions.",
    "The public form writes straight into Firestore through its REST API. The timestamp comes from the server rather than the browser, so it cannot be forged, and a condition in the rules prevents overwriting an existing request. The message shows up immediately in the panel's \"Solicitudes\" section.",
    "The client's photos were processed in batch with Python and Pillow: resizing, compression and trimming the leftover whitespace. With the material finally consistent, I redesigned the landing to use the width of the screen — a figures strip, benefits and process side by side — instead of a narrow column with a lot of empty space.",
  ],
  architecture: [
    "Astro 4 — public landing generated as static HTML",
    "React 18 + Vite 5 — admin panel on its own subdomain",
    "Firebase Authentication — sessions and administrator / technician roles",
    "Firestore + security rules — data and access control in a single layer",
    "Firestore REST API — the public form writes with no back end",
    "Vercel — two projects, deployed automatically on every push",
    "Python + Pillow — batch processing of the job photos",
  ],
  technologies: [
    { name: "Astro", role: "Static landing: HTML generated at build time, no framework JavaScript" },
    { name: "React + Vite", role: "Admin panel, as a standalone application" },
    { name: "Firebase Auth", role: "Sign-in and role separation" },
    { name: "Firestore rules", role: "The system's security layer, since there is no back end" },
    { name: "Firestore", role: "Database for appointments, customers, quotes, payments, expenses, stock and payroll" },
    { name: "Vercel", role: "Deployment of both applications from the same repository" },
    { name: "Pillow", role: "Resizing and compression of the job photos" },
  ],
  features: [
    {
      title: "Midea catalogue",
      description:
        "Mini-split units from 12,000 to 36,000 BTU, in 110 V and 220 V, with their specifications and warranty.",
    },
    {
      title: "Requests from the website",
      description:
        "The public form writes to the database and the request appears in the panel straight away.",
    },
    {
      title: "Appointments and customers",
      description:
        "A schedule of visits and a record for each customer with their history of jobs.",
    },
    {
      title: "Quotes and payments",
      description:
        "Written quotes with materials, labour and timeframe, and tracking of what has been paid and what is outstanding.",
    },
    {
      title: "Stock and expenses",
      description:
        "Control of equipment and materials, and a record of the costs of each job.",
    },
    {
      title: "Payroll",
      description:
        "Working out what each technician is owed, without scrolling back through WhatsApp conversations.",
    },
    {
      title: "Separate roles",
      description:
        "Administrators and technicians see and can do different things, enforced in the database rules.",
    },
  ],
  process: [
    "Discovery — Understanding how the business was run over WhatsApp and what was being lost along the way.",
    "Architecture — Deciding on two separate applications and what belonged in each, before writing any code.",
    "Landing — Structure, content and design of the public site, with the path to a quote as its only goal.",
    "Material — Batch processing of the client's photos, and a redesign of the site once the material was consistent.",
    "Panel — The seven operating modules, on top of the Firestore data model.",
    "Security — Firestore rules, migration of profiles to `usuarios/{uid}`, and creating users without losing the administrator's session.",
    "Deployment — Two Vercel projects, domain and company email, publishing automatically on every push.",
  ],
  decisions: [
    {
      title: "Two applications instead of one",
      body: "A single React application with public and private routes would have been simpler. Both halves would have been worse for it: the landing would load a framework it doesn't need and lose the speed and indexing that matter most to a page that has to show up when somebody searches for air conditioning in La Unión. Splitting them lets each optimise for its own job, at the cost of maintaining two deployments.",
    },
    {
      title: "Firebase rather than a server of my own",
      body: "I had already deployed systems on a VPS with nginx and PM2, and I know what keeping one alive costs. For a four-person business, that maintenance falls on somebody non-technical the moment I'm not around. Firebase takes the server out of the equation and the free plan covers the whole operation, with a trade-off I accepted deliberately: security stops being code I control and becomes declarative rules that have to be written far more carefully.",
    },
    {
      title: "No prices on the site",
      body: "It's the first question every customer asks, and the temptation is to answer it with a table. But the business works through diagnosis and a written quote, because every installation depends on the space. Publishing prices would have meant inventing ranges that couldn't be honoured. Instead the whole site pushes towards a single button: request a quote.",
    },
    {
      title: "No invented content",
      body: "A new site looks empty, and the easy way out is filler reviews, round numbers and catalogue models nobody ever sold. There are none: the project photos are real jobs by the team and every figure was confirmed by the client. A site that promises what the company doesn't do earns a first visit and no second one.",
    },
    {
      title: "Leaving Firebase Storage out",
      body: "It was the natural choice for the photos, but it means leaving the free plan. With a set of images that changes a few times a year, serving them from the deployment itself costs nothing and performs the same. If the catalogue grows to the point of needing uploads from the panel, the change is contained to that one piece.",
    },
  ],
  results: [
    "Both applications are in production and four people use the panel daily to run the business.",
    "The company went from existing only on social media to having a site of its own showing the services, real jobs and the Midea catalogue.",
    "Payments, expenses and payroll stopped depending on memory and on scrolling back through conversations.",
    "Form requests land directly in the panel, although WhatsApp is still the channel most customers arrive through.",
    "The infrastructure costs nothing per month: there is no server to maintain or pay for.",
  ],
  learned: [
    "With no back end of your own, the database rules are the entire security system. It is less code and a great deal more responsibility: a mistake in a rule doesn't show up as a failure, but as somebody quietly seeing data that isn't theirs.",
    "Real content arrives in the state it lives in, not the state you hoped for. The client's photos came from WhatsApp, and processing them was development work just as much as writing the interface: without it the site looked improvised no matter how careful the code was.",
    "Deciding what not to build mattered as much as what got built. No prices, no invented reviews and no Storage were product decisions, and each one rests on how the business actually works.",
  ],
};
