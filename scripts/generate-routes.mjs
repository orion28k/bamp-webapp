// Generates public/sitemap.xml and public/routes.json from the app's routes and data.
//
//   node scripts/generate-routes.mjs      (runs automatically before `npm run build`)
//
// routes.json is read by the production server (bamp-webapp-prod/server/index.js)
// to send real 404s for unknown URLs and 301s for renamed URLs.
//
// The data files are imported directly as TypeScript using Node's built-in type
// stripping (Node >= 22.18). They must stay free of `@/` alias imports and
// non-erasable TS syntax (enums, namespaces).

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://thebamp.org";
const TODAY = new Date().toISOString().slice(0, 10);

const gallery = await import("../src/data/galleryArtworks.ts");
const featured = await import("../src/data/artworks.ts");
const press = await import("../src/data/pressPosts.ts");

// ---------------------------------------------------------------------------
// Static routes. Keep in sync with <Routes> in src/App.tsx.
// index: false → valid page (200) but left out of the sitemap.
// ---------------------------------------------------------------------------
const staticRoutes = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/about", changefreq: "monthly", priority: 0.9 },
  { path: "/services", changefreq: "monthly", priority: 0.9 },
  { path: "/gallery", changefreq: "weekly", priority: 0.8 },
  { path: "/featured-stories", changefreq: "weekly", priority: 0.8 },
  { path: "/mural-tour", changefreq: "monthly", priority: 0.8 },
  { path: "/art-clash", changefreq: "monthly", priority: 0.7 },
  { path: "/gala", changefreq: "monthly", priority: 0.7 },
  { path: "/podcast", changefreq: "monthly", priority: 0.7 },
  { path: "/kenya", changefreq: "monthly", priority: 0.7 },
  { path: "/ourteam", changefreq: "monthly", priority: 0.7 },
  { path: "/join-us", changefreq: "monthly", priority: 0.7 },
  { path: "/contact", changefreq: "monthly", priority: 0.7 },
  { path: "/donate", changefreq: "monthly", priority: 0.7 },
  { path: "/shop", changefreq: "monthly", priority: 0.5 },
  // Form-only pages: reachable, but noindex and not in the sitemap.
  { path: "/volunteer", index: false },
  { path: "/artist-signup", index: false },
  { path: "/mural-tour/register", index: false },
  { path: "/coming-soon", index: false },
];

// Old URLs that should permanently redirect (server 301).
const staticRedirects = {
  "/join-the-team": "/join-us",
  "/featured-artwork": "/featured-stories",
  "/press": "/featured-stories",
};

// ---------------------------------------------------------------------------

const encodePath = (p) => encodeURI(p);

const entries = [...staticRoutes];

for (const a of featured.artworks) {
  entries.push({
    path: `/featured-stories/${a.slug}`,
    changefreq: "monthly",
    priority: 0.7,
    images: [a.image, a.image2].filter(Boolean),
  });
}

for (const p of press.pressPosts) {
  entries.push({
    path: `/featured-stories/${p.slug}`,
    changefreq: "monthly",
    priority: 0.6,
    lastmod: p.date,
    images: [p.coverImage, ...p.body.flatMap((b) => (b.type === "image" ? [b.src] : b.type === "imagePair" ? b.images.map((i) => i.src) : []))],
  });
}

for (const a of gallery.artworks) {
  entries.push({
    path: `/gallery/${gallery.artworkSlug(a)}`,
    changefreq: "monthly",
    priority: 0.6,
    images: [a.src],
  });
}

// Sanity check: no duplicate paths.
const seen = new Set();
for (const e of entries) {
  if (seen.has(e.path)) throw new Error(`Duplicate route: ${e.path}`);
  seen.add(e.path);
}

const redirects = {
  ...staticRedirects,
  ...Object.fromEntries(featured.artworks.map((a) => [`/featured-artwork/${a.slug}`, `/featured-stories/${a.slug}`])),
  ...Object.fromEntries(press.pressPosts.map((p) => [`/press/${p.slug}`, `/featured-stories/${p.slug}`])),
  ...Object.fromEntries(
    Object.entries(gallery.legacyGallerySlugs).map(([from, to]) => [`/gallery/${from}`, `/gallery/${to}`]),
  ),
};
for (const [from, to] of Object.entries(redirects)) {
  if (seen.has(from)) throw new Error(`Redirect source is also a live route: ${from}`);
  if (!seen.has(to)) throw new Error(`Redirect target is not a known route: ${from} -> ${to}`);
}

// Preserve existing <lastmod> values so dates only move when we say so.
const sitemapPath = path.join(ROOT, "public/sitemap.xml");
const previousLastmod = new Map();
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)) {
    previousLastmod.set(m[1], m[2]);
  }
}

const xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const urlXml = entries
  .filter((e) => e.index !== false)
  .map((e) => {
    const loc = `${BASE_URL}${encodePath(e.path)}`;
    const lastmod = e.lastmod ?? previousLastmod.get(loc) ?? TODAY;
    const images = (e.images ?? [])
      .map((src) => `    <image:image>\n      <image:loc>${xmlEscape(`${BASE_URL}${encodePath(src)}`)}</image:loc>\n    </image:image>\n`)
      .join("");
    return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority.toFixed(1)}</priority>\n    <lastmod>${lastmod}</lastmod>\n${images}  </url>\n`;
  })
  .join("");

writeFileSync(
  sitemapPath,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlXml}</urlset>\n`,
);

writeFileSync(
  path.join(ROOT, "public/routes.json"),
  JSON.stringify({ routes: entries.map((e) => e.path), redirects }, null, 2) + "\n",
);

console.log(
  `generate-routes: ${entries.length} routes (${entries.filter((e) => e.index !== false).length} in sitemap), ${Object.keys(redirects).length} redirects`,
);
