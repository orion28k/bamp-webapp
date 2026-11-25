// Pre-renders every route in public/routes.json to static HTML.
//
//   node scripts/prerender.mjs      (runs automatically after `vite build`)
//
// Writes dist/_pages/<route>.html ("/" → dist/_pages/index.html). The prod
// server sends that file for a known route, so crawlers that don't run
// JavaScript (GPTBot, ClaudeBot, PerplexityBot, link previews) get the page's
// real text, title, description, canonical and JSON-LD. The browser then
// renders the React app over it as usual.
//
// dist/index.html is left as the plain app shell; the server still uses it for
// unknown URLs (404) and as a fallback if a page file is missing.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { build } from "vite";
import react from "@vitejs/plugin-react-swc";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const SSR_OUT = path.join(ROOT, "node_modules/.cache/bamp-ssr");
const PAGES = path.join(DIST, "_pages");

// 1. Bundle the server entry for Node.
await build({
  configFile: false,
  root: ROOT,
  logLevel: "warn",
  publicDir: false,
  plugins: [react()],
  resolve: { alias: { "@": path.join(ROOT, "src") } },
  build: {
    ssr: "src/entry-server.tsx",
    outDir: SSR_OUT,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
  },
});

const { render } = await import(pathToFileURL(path.join(SSR_OUT, "entry-server.mjs")).href);

// 2. Render each route into the built shell.
const template = readFileSync(path.join(DIST, "index.html"), "utf8");
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_BLOCK.test(template)) throw new Error("dist/index.html is missing the <!-- seo:start --> … <!-- seo:end --> markers");
if (!template.includes(ROOT_DIV)) throw new Error(`dist/index.html is missing ${ROOT_DIV}`);

const { routes } = JSON.parse(readFileSync(path.join(ROOT, "public/routes.json"), "utf8"));

rmSync(PAGES, { recursive: true, force: true });
let failed = 0;
for (const route of routes) {
  try {
    const { html, head } = render(route);
    // A page without <SEO> keeps the default tags from index.html.
    const hasOwnTags = head.includes("<title");
    if (!hasOwnTags) console.warn(`prerender: ${route} has no <SEO>; using the default tags`);
    const page = template
      .replace(SEO_BLOCK, (block) => (hasOwnTags ? head : block))
      .replace(ROOT_DIV, () => `<div id="root">${html}</div>`);
    const file = path.join(PAGES, route === "/" ? "index.html" : `${route.slice(1)}.html`);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, page);
  } catch (err) {
    failed++;
    console.error(`prerender: ${route} failed: ${err.message}`);
  }
}

console.log(`prerender: ${routes.length - failed}/${routes.length} pages written to dist/_pages`);
if (failed) process.exit(1);

// 3. dist/llms.txt — a plain-text map of the site for AI assistants
// (https://llmstxt.org), built from each page's own <title> and description.
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const pageInfo = (route) => {
  const file = path.join(PAGES, route === "/" ? "index.html" : `${route.slice(1)}.html`);
  const html = readFileSync(file, "utf8");
  if (/<meta[^>]*name="robots"[^>]*noindex/.test(html)) return null;
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? route;
  const description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "";
  return { url: `https://thebamp.org${route === "/" ? "" : route}`, title: decode(title), description: decode(description) };
};
const line = (p) => `- [${p.title}](${p.url})${p.description ? `: ${p.description}` : ""}`;
// Only pages that are in the sitemap (skips form-only and placeholder pages).
const inSitemap = new Set(
  [...readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/thebamp\.org([^<]*)<\/loc>/g)].map((m) => m[1] || "/"),
);
const pages = routes.filter((r) => inSitemap.has(r)).map((r) => [r, pageInfo(r)]).filter(([, p]) => p);
const section = (test) => pages.filter(([r]) => test(r)).map(([, p]) => line(p)).join("\n");

const llms = `# Bay Area Mural Program (BAMP)

> The Bay Area Mural Program (BAMP) is an award-winning nonprofit public art organization based in Oakland, California. BAMP delivers large-scale murals for communities, schools, brands and municipalities across the Bay Area and beyond, and runs youth mural programs, public mural tours, the Art Clash live art battle and the Oakland Artist Gala.

- Website: https://thebamp.org
- Location: Oakland, CA
- Email: camp@thebamp.org
- Instagram: https://www.instagram.com/bamp_art
- YouTube: https://www.youtube.com/@UrbanArtistTalk

## Main pages

${section((r) => !r.startsWith("/featured-stories/") && !r.startsWith("/gallery/"))}

## Featured stories

${section((r) => r.startsWith("/featured-stories/"))}

## Optional

${section((r) => r.startsWith("/gallery/"))}
`;
writeFileSync(path.join(DIST, "llms.txt"), llms);
console.log(`prerender: wrote dist/llms.txt (${pages.length} pages)`);
