/**
 * Local production preview that behaves like Netlify / Cloudflare Pages:
 * clean URLs (/about -> about.html), real HTTP 404 with 404.html,
 * the security headers from public/_headers (including the CSP) and compression.
 * Usage: npm run serve   (after npm run build)
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.env.PORT) || 4173;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
};

const headerText = await fs.readFile(path.join(root, '_headers'), 'utf8').catch(() => '');
const globalHeaders = {};
let inGlobal = false;
for (const line of headerText.split('\n')) {
  if (/^\S/.test(line)) inGlobal = line.trim() === '/*';
  else if (inGlobal && line.includes(':')) {
    const i = line.indexOf(':');
    globalHeaders[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
}
delete globalHeaders['Strict-Transport-Security'];

async function tryFile(p) {
  try {
    const stat = await fs.stat(p);
    return stat.isFile() ? p : null;
  } catch {
    return null;
  }
}

http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const safe = path.normalize(url).replace(/^(\.\.[/\\])+/, '');
    let file = await tryFile(path.join(root, safe));
    if (!file && safe.endsWith('/')) file = await tryFile(path.join(root, safe, 'index.html'));
    if (!file) file = await tryFile(path.join(root, `${safe.replace(/\/$/, '')}.html`));
    let status = 200;
    if (!file || file.includes(`${path.sep}.vite${path.sep}`)) {
      file = path.join(root, '404.html');
      status = 404;
    }
    let body = await fs.readFile(file);
    const headers = { ...globalHeaders, 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' };
    // Compress text responses the way production hosts do.
    if (/\.(html|js|css|svg|xml|txt|json|webmanifest)$/.test(file) && /\bbr\b/.test(req.headers['accept-encoding'] ?? '')) {
      body = zlib.brotliCompressSync(body);
      headers['Content-Encoding'] = 'br';
      headers['Vary'] = 'Accept-Encoding';
    } else if (/\.(html|js|css|svg|xml|txt|json|webmanifest)$/.test(file) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
      body = zlib.gzipSync(body);
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
    }
    if (/\/assets\//.test(file)) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    res.writeHead(status, headers);
    res.end(body);
  })
  .listen(port, () => console.log(`Serving dist/ on http://localhost:${port}`));
