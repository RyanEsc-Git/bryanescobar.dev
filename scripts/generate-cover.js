/**
 * Genera las portadas de marca de los proyectos.
 *
 *   npm run cover             → todas las definidas aquí
 *   npm run cover -- climatech → solo una
 *
 * Salida: public/projects/cover-<slug>.png  (1600 × 1000)
 *
 * Requiere sharp, que ya viene con Next. El texto se dibuja como SVG y sharp
 * lo rasteriza con las fuentes del sistema; por eso la familia empieza por
 * "Segoe UI", que es la que usa Windows.
 *
 * Las portadas de sgtt, taller-tony, distribuidora e id-inventory se hicieron
 * antes que este script y no están definidas aquí: sus PNG son los buenos y no
 * hay que regenerarlos.
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const W = 1600;
const H = 1000;
const OUT_DIR = path.join(__dirname, "..", "public", "projects");

/** Margen izquierdo del bloque de texto y de la barra de acento. */
const BAR_X = 110;
const TEXT_X = 150;

const covers = {
  climatech: {
    // Cian: el frío del aire acondicionado, y no choca con el verde de
    // id-inventory ni con el azul marino de sgtt.
    accent: "#22D3EE",
    from: "#061519",
    to: "#0C2C35",
    eyebrow: "LANDING · PANEL ADMINISTRATIVO",
    title: "CLIMATECH",
    subtitle: "Sitio público y sistema interno de operación",
    stack: "Astro · React · Firebase · Vercel",
  },
};

/** Escapa lo que rompería el SVG si apareciera en un texto. */
function esc(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Rejilla tenue de fondo, del mismo paso que el resto de las portadas. */
function grid(step = 64) {
  const lines = [];
  for (let x = step; x < W; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" />`);
  }
  for (let y = step; y < H; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" />`);
  }
  return `<g stroke="#FFFFFF" stroke-opacity="0.028" stroke-width="1">${lines.join("")}</g>`;
}

function buildSvg(c) {
  const FONT = "Segoe UI, Helvetica Neue, Arial, sans-serif";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.to}" />
      <stop offset="100%" stop-color="${c.from}" />
    </linearGradient>
    <radialGradient id="glow" cx="0.28" cy="0.5" r="0.75">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="0.10" />
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)" />
  ${grid()}
  <rect width="${W}" height="${H}" fill="url(#glow)" />

  <rect x="${BAR_X}" y="335" width="4" height="325" fill="${c.accent}" />

  <text x="${TEXT_X}" y="385" font-family="${FONT}" font-size="23"
        font-weight="600" letter-spacing="7" fill="${c.accent}">${esc(c.eyebrow)}</text>

  <text x="${TEXT_X}" y="487" font-family="${FONT}" font-size="68"
        font-weight="700" letter-spacing="1" fill="#FFFFFF">${esc(c.title)}</text>

  <text x="${TEXT_X}" y="551" font-family="${FONT}" font-size="32"
        font-weight="400" fill="#D4D4D8">${esc(c.subtitle)}</text>

  <text x="${TEXT_X}" y="641" font-family="${FONT}" font-size="26"
        font-weight="400" fill="#9CA3AF">${esc(c.stack)}</text>
</svg>`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const pedidos = process.argv.slice(2).filter((arg) => arg in covers);
  const slugs = pedidos.length ? pedidos : Object.keys(covers);

  for (const slug of slugs) {
    const out = path.join(OUT_DIR, `cover-${slug}.png`);
    await sharp(Buffer.from(buildSvg(covers[slug]))).png().toFile(out);
    console.log("Portada generada en:", out);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
