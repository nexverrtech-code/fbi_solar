/**
 * Static prerendering.
 * Renders every public route to real HTML with its own <title>, meta tags,
 * canonical URL and JSON-LD, then writes sitemap.xml and robots.txt.
 *
 * Output layout (works on Netlify, Cloudflare Pages and Vercel with clean URLs):
 *   /            -> dist/index.html
 *   /about       -> dist/about.html
 *   /solar/stp   -> dist/water/stp.html
 *   unknown URLs -> dist/404.html (served with HTTP 404 by the host)
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headToHtml(tags) {
  return tags
    .map((t) => {
      const attrs = Object.entries(t.attrs)
        .map(([k, v]) => ` ${k}="${escapeAttr(v)}"`)
        .join('');
      if (t.tag === 'title') return `<title>${escapeText(t.content)}</title>`;
      if (t.tag === 'script') return `<script${attrs} data-seo>${t.content}</script>`;
      return `<${t.tag}${attrs} data-seo>`;
    })
    .join('\n    ');
}

function routeFile(route) {
  if (route === '/') return 'index.html';
  if (route === '/404') return '404.html';
  return `${route.slice(1)}.html`;
}

/** Adds <link rel="modulepreload"> for the page chunk so it downloads in parallel with the main bundle. */
function pagePreloads(manifest, route) {
  const page =
    route === '/' ? 'Home'
    : route === '/about' ? 'About'
    : route === '/solar' ? 'SolarSolutions'
    : route === '/water' ? 'WaterSolutions'
    : /^\/(solar|water)\//.test(route) ? 'ProductDetails'
    : route === '/projects' ? 'Projects'
    : route === '/support' ? 'Support'
    : route === '/contact' ? 'Contact'
    : route === '/privacy-policy' ? 'PrivacyPolicy'
    : route === '/terms' ? 'Terms'
    : 'NotFound';
  const seen = new Set();
  const files = [];
  const walk = (key) => {
    const entry = manifest[key];
    if (!entry || seen.has(key)) return;
    seen.add(key);
    files.push(entry.file);
    (entry.imports ?? []).forEach(walk);
  };
  walk(`src/pages/${page}.tsx`);
  return files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ');
}

async function main() {
  let template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

  // Inline the (small, compressed ~10 KB) stylesheet so first paint does not wait for an extra request.
  const cssLink = template.match(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/);
  if (cssLink) {
    const css = await fs.readFile(path.join(dist, cssLink[1]), 'utf8');
    template = template.replace(cssLink[0], () => `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`);
  }
  const manifest = JSON.parse(await fs.readFile(path.join(dist, '.vite', 'manifest.json'), 'utf8'));
  const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
  const { render, getSeo, prerenderRoutes, sitemapRoutes, buildHeadTags, siteConfig } = server;

  if (siteConfig.isPlaceholderDomain) {
    console.warn('\n⚠  VITE_SITE_URL is not set. Canonical URLs and sitemap.xml use the placeholder https://www.example.com.');
    console.warn('   Set VITE_SITE_URL to the production domain before deploying (see README).\n');
  }

  const routes = prerenderRoutes();
  for (const route of routes) {
    const appHtml = await render(route);
    const seo = getSeo(route);
    let head = headToHtml(buildHeadTags(seo));
    if (siteConfig.googleSiteVerification && route === '/') {
      head += `\n    <meta name="google-site-verification" content="${escapeAttr(siteConfig.googleSiteVerification)}">`;
    }
    const imagePreload = seo.preloadImage
      ? `<link rel="preload" as="image" href="${escapeAttr(seo.preloadImage.src)}"${
          seo.preloadImage.srcSet ? ` imagesrcset="${escapeAttr(seo.preloadImage.srcSet)}" imagesizes="${escapeAttr(seo.preloadSizes)}"` : ''
        } fetchpriority="high">\n    `
      : '';
    const preloads = imagePreload + pagePreloads(manifest, route);
    const html = template
      .replace('<!--app-head-->', `${head}\n    ${preloads}`)
      .replace('<!--app-html-->', appHtml);
    const out = path.join(dist, routeFile(route));
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, html);
    console.log(`  prerendered ${route.padEnd(24)} → ${path.relative(root, out)}`);
  }

  // sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const urls = sitemapRoutes()
    .map(
      (s) =>
        `  <url>\n    <loc>${s.canonical}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${s.sitemap.changefreq}</changefreq>\n    <priority>${s.sitemap.priority.toFixed(1)}</priority>\n  </url>`,
    )
    .join('\n');
  await fs.writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );

  // robots.txt
  await fs.writeFile(
    path.join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`,
  );

  await fs.rm(ssrDir, { recursive: true, force: true });
  console.log(`\n✓ ${routes.length} pages prerendered, sitemap.xml (${sitemapRoutes().length} URLs) and robots.txt written.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
