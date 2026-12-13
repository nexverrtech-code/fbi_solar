/**
 * Generates the brand assets:
 *   - favicon.svg, favicon-32.png, apple-touch-icon.png, logo-512.png
 *   - og-image.png (1200×630)
 *
 * Run with: node scripts/generate-assets.mjs
 * Replace any illustration with a real photo later (see README → Images).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');

const C = {
  forest: '#103D32',
  leaf: '#287A55',
  leafLight: '#5FA77F',
  gold: '#E8B339',
  goldLight: '#F4D27E',
  water: '#167BA7',
  waterLight: '#5CC0E8',
  sky1: '#DCEFF5',
  sky2: '#F6FAF7',
  canvas: '#F5F8F6',
  panel: '#1D3F5E',
  panelLine: '#4C7DA3',
  wall: '#F1ECE2',
  wall2: '#E2DACB',
  roof: '#B5573B',
  concrete: '#C9CFCB',
  concreteDark: '#A7AFAA',
  steel: '#8C9AA3',
  white: '#FFFFFF',
};

const svg = (w, h, body, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">` +
  `<defs>${defs}` +
  `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient>` +
  `<linearGradient id="skyWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6EBF5"/><stop offset="1" stop-color="#F3F8FA"/></linearGradient>` +
  `<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B5B82"/><stop offset="1" stop-color="${C.panel}"/></linearGradient>` +
  `<linearGradient id="vessel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0F5D80"/><stop offset=".45" stop-color="#2A9BCB"/><stop offset="1" stop-color="#0F5D80"/></linearGradient>` +
  `<linearGradient id="tank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D5DCE0"/><stop offset=".5" stop-color="#F4F7F8"/><stop offset="1" stop-color="#C2CBD0"/></linearGradient>` +
  `<linearGradient id="waterFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD0EE"/><stop offset="1" stop-color="${C.water}"/></linearGradient>` +
  `</defs>${body}</svg>`;

const sun = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r * 2.2}" fill="${C.gold}" opacity=".12"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r * 1.5}" fill="${C.gold}" opacity=".18"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.gold}"/>`;

const cloud = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="22"/><ellipse cx="-30" cy="-14" rx="34" ry="24"/><ellipse cx="20" cy="-20" rx="40" ry="30"/></g>`;

const tree = (x, y, s = 1, color = C.leaf) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-10" width="12" height="60" rx="4" fill="#6B4E36"/>` +
  `<circle cx="0" cy="-40" r="46" fill="${color}"/><circle cx="-26" cy="-14" r="30" fill="${color}"/><circle cx="28" cy="-12" r="32" fill="${color}"/>` +
  `<circle cx="-12" cy="-54" r="18" fill="#fff" opacity=".08"/></g>`;

/** A solar panel as a parallelogram with a cell grid. p0..p3 = corners (tl, tr, br, bl). */
function panel([p0, p1, p2, p3], cols = 6, rows = 4) {
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  let lines = '';
  for (let i = 1; i < cols; i++) {
    const a = lerp(p0, p1, i / cols);
    const b = lerp(p3, p2, i / cols);
    lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
  }
  for (let j = 1; j < rows; j++) {
    const a = lerp(p0, p3, j / rows);
    const b = lerp(p1, p2, j / rows);
    lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
  }
  const pts = [p0, p1, p2, p3].map((p) => p.join(',')).join(' ');
  return (
    `<polygon points="${pts}" fill="url(#glass)" stroke="#DDE6EC" stroke-width="3" stroke-linejoin="round"/>` +
    `<g stroke="${C.panelLine}" stroke-width="1.4" opacity=".8">${lines}</g>` +
    `<polygon points="${p0.join(',')} ${lerp(p0, p1, 0.35).join(',')} ${lerp(p3, p2, 0.12).join(',')} ${p3.join(',')}" fill="#fff" opacity=".07"/>`
  );
}

/** A tilted panel row seen from the front, on legs. */
function tiltedRow(x, y, w, h, legs = true) {
  const skew = h * 0.35;
  const body = panel(
    [
      [x + skew, y],
      [x + w + skew, y],
      [x + w, y + h],
      [x, y + h],
    ],
    Math.max(4, Math.round(w / 34)),
    3,
  );
  const leg = legs
    ? `<g fill="${C.steel}"><rect x="${x + 10}" y="${y + h}" width="5" height="${h * 0.35}"/><rect x="${x + w - 15}" y="${y + h}" width="5" height="${h * 0.35}"/><rect x="${x + w / 2}" y="${y + h}" width="5" height="${h * 0.35}"/></g>`
    : '';
  return leg + body;
}

/* ---------------------------- Scenes ---------------------------- */

function residential(w, h) {
  const g = h * 0.8;
  const houseX = w * 0.22;
  const houseW = w * 0.56;
  const wallTop = h * 0.5;
  const roofPeak = h * 0.22;
  const roof = `<polygon points="${houseX - 40},${wallTop} ${houseX + houseW * 0.28},${roofPeak} ${houseX + houseW + 40},${roofPeak} ${houseX + houseW + 40 + 40},${wallTop}" fill="${C.roof}"/>`;
  const roofShade = `<polygon points="${houseX - 40},${wallTop} ${houseX + houseW + 80},${wallTop} ${houseX + houseW + 76},${wallTop + 14} ${houseX - 36},${wallTop + 14}" fill="#8F3F2A"/>`;
  // Panels on the roof plane
  let panels = '';
  const rows = 2;
  const cols = 4;
  const top = roofPeak + 22;
  const bottom = wallTop - 22;
  const rh = (bottom - top) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const y0 = top + r * rh + 6;
      const y1 = y0 + rh - 12;
      const shift = (yy) => ((yy - roofPeak) / (wallTop - roofPeak)) * -(houseW * 0.28 + 40);
      const left = houseX + houseW * 0.28 + 30;
      const span = (houseW + 40 - houseW * 0.28 - 60) / cols;
      const xA = left + c * span + 6;
      const xB = xA + span - 12;
      panels += panel(
        [
          [xA + shift(y0), y0],
          [xB + shift(y0), y0],
          [xB + shift(y1), y1],
          [xA + shift(y1), y1],
        ],
        4,
        3,
      );
    }
  }
  const walls =
    `<rect x="${houseX}" y="${wallTop + 14}" width="${houseW + 40}" height="${g - wallTop - 14}" fill="${C.wall}"/>` +
    `<rect x="${houseX}" y="${wallTop + 14}" width="${houseW + 40}" height="18" fill="${C.wall2}"/>` +
    `<rect x="${houseX + 50}" y="${wallTop + 80}" width="110" height="${g - wallTop - 80}" rx="4" fill="${C.forest}"/>` +
    `<circle cx="${houseX + 140}" cy="${wallTop + 80 + (g - wallTop - 80) / 2}" r="5" fill="${C.gold}"/>` +
    [0, 1].map((i) => `<g transform="translate(${houseX + 230 + i * 210} ${wallTop + 80})"><rect width="150" height="110" rx="6" fill="#BFD9E6" stroke="#fff" stroke-width="8"/><line x1="75" y1="0" x2="75" y2="110" stroke="#fff" stroke-width="6"/></g>`).join('');
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      sun(w * 0.84, h * 0.15, 46) +
      cloud(w * 0.18, h * 0.14, 1) +
      cloud(w * 0.55, h * 0.1, 0.7) +
      tree(w * 0.1, g - 50, 1.4, C.leafLight) +
      tree(w * 0.92, g - 40, 1.2) +
      walls +
      roofShade +
      roof +
      panels +
      `<rect y="${g}" width="${w}" height="${h - g}" fill="${C.leaf}"/>` +
      `<rect y="${g}" width="${w}" height="14" fill="${C.forest}" opacity=".25"/>` +
      `<path d="M${houseX + 60} ${h} L${houseX + 100} ${g} L${houseX + 150} ${g} L${houseX + 190} ${h}Z" fill="${C.concrete}"/>`,
  );
}

function commercial(w, h) {
  const roofY = h * 0.46;
  const bx = w * 0.06;
  const bw = w * 0.88;
  let rows = '';
  for (let r = 0; r < 3; r++) {
    const y = roofY - 120 + r * 48;
    const inset = 60 - r * 20;
    const rw = (bw - inset * 2) / 3 - 20;
    for (let c = 0; c < 3; c++) rows += tiltedRow(bx + inset + c * (rw + 20), y, rw, 38 + r * 4);
  }
  const windows = Array.from({ length: 4 }, (_, r) =>
    Array.from({ length: 9 }, (_, c) => `<rect x="${bx + 40 + c * ((bw - 80) / 9)}" y="${roofY + 50 + r * 80}" width="${(bw - 80) / 9 - 18}" height="52" rx="3" fill="#BFD9E6"/>`).join(''),
  ).join('');
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      sun(w * 0.15, h * 0.13, 40) +
      cloud(w * 0.7, h * 0.11, 0.9) +
      `<polygon points="${bx - 20},${roofY} ${bx + bw + 20},${roofY} ${bx + bw - 40},${roofY - 150} ${bx + 40},${roofY - 150}" fill="#D9DED9"/>` +
      rows +
      `<rect x="${bx - 20}" y="${roofY}" width="${bw + 40}" height="16" fill="${C.concreteDark}"/>` +
      `<rect x="${bx}" y="${roofY + 16}" width="${bw}" height="${h - roofY}" fill="${C.wall}"/>` +
      windows +
      `<rect y="${h * 0.93}" width="${w}" height="${h * 0.07}" fill="${C.leaf}"/>`,
  );
}

function powerPlant(w, h) {
  const horizon = h * 0.36;
  let rows = '';
  for (let r = 0; r < 6; r++) {
    const t = r / 5;
    const y = horizon + 20 + t * t * (h * 0.52) + r * 18;
    const scale = 0.35 + t * 0.85;
    const rowW = w * (0.5 + t * 0.62);
    const x = (w - rowW) / 2;
    rows += tiltedRow(x, y, rowW, 34 * scale + 6);
  }
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      sun(w * 0.78, h * 0.12, 44) +
      cloud(w * 0.25, h * 0.12, 0.8) +
      `<path d="M0 ${horizon} Q ${w * 0.25} ${horizon - 40} ${w * 0.5} ${horizon - 10} T ${w} ${horizon - 20} V ${h} H 0Z" fill="#9CC9A6"/>` +
      `<rect y="${horizon}" width="${w}" height="${h - horizon}" fill="#B9D7B0"/>` +
      tree(w * 0.06, horizon + 6, 0.5) +
      tree(w * 0.95, horizon + 4, 0.55) +
      rows,
  );
}

function waterHeater(w, h) {
  const roofY = h * 0.66;
  const cx = w * 0.5;
  let tubes = '';
  const tubesN = 14;
  const tx0 = cx - 280;
  for (let i = 0; i < tubesN; i++) {
    const x = tx0 + i * 40;
    tubes += `<line x1="${x + 70}" y1="${roofY - 330}" x2="${x}" y2="${roofY - 40}" stroke="#2B4F6E" stroke-width="22" stroke-linecap="round"/>`;
    tubes += `<line x1="${x + 66}" y1="${roofY - 320}" x2="${x - 2}" y2="${roofY - 50}" stroke="#7EA6C4" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  }
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      sun(w * 0.15, h * 0.14, 44) +
      cloud(w * 0.78, h * 0.1, 0.8) +
      // frame
      `<g stroke="${C.steel}" stroke-width="10" stroke-linecap="round"><line x1="${tx0 + 20}" y1="${roofY - 20}" x2="${tx0 + 80}" y2="${roofY - 330}"/><line x1="${tx0 + 540}" y1="${roofY - 20}" x2="${tx0 + 600}" y2="${roofY - 330}"/><line x1="${tx0 + 560}" y1="${roofY}" x2="${tx0 + 560}" y2="${roofY - 120}"/><line x1="${tx0 + 20}" y1="${roofY}" x2="${tx0 + 20}" y2="${roofY - 120}"/></g>` +
      tubes +
      // tank
      `<rect x="${tx0 + 40}" y="${roofY - 420}" width="640" height="110" rx="55" fill="url(#tank)" stroke="#9AA7AF" stroke-width="3"/>` +
      `<circle cx="${tx0 + 95}" cy="${roofY - 365}" r="30" fill="#E7ECEF" stroke="#9AA7AF" stroke-width="3"/>` +
      `<rect x="${tx0 + 300}" y="${roofY - 395}" width="160" height="22" rx="11" fill="${C.forest}" opacity=".85"/>` +
      `<rect x="0" y="${roofY}" width="${w}" height="22" fill="${C.concreteDark}"/>` +
      `<rect x="0" y="${roofY + 22}" width="${w}" height="${h - roofY}" fill="${C.wall}"/>` +
      `<path d="M${tx0 + 600} ${roofY - 300} C ${tx0 + 760} ${roofY - 300} ${tx0 + 780} ${roofY - 200} ${tx0 + 780} ${roofY + 140}" fill="none" stroke="${C.steel}" stroke-width="12"/>` +
      `<rect x="${w * 0.08}" y="${roofY + 90}" width="200" height="150" rx="6" fill="#BFD9E6" stroke="#fff" stroke-width="8"/>`,
  );
}

function roPurifier(w, h) {
  const ux = w * 0.38;
  const uy = h * 0.14;
  const uw = 300;
  const uh = 460;
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="#EEF3F1"/>` +
      // tiles
      `<g stroke="#DDE5E1" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 70}" x2="${w}" y2="${i * 70}"/>`).join('')}${Array.from({ length: 18 }, (_, i) => `<line x1="${i * 70}" y1="0" x2="${i * 70}" y2="${h * 0.72}"/>`).join('')}</g>` +
      // counter
      `<rect y="${h * 0.72}" width="${w}" height="26" fill="${C.forest}"/>` +
      `<rect y="${h * 0.72 + 26}" width="${w}" height="${h}" fill="#D7CBB8"/>` +
      `<g fill="#C6B89F">${[0, 1, 2, 3].map((i) => `<rect x="${60 + i * 290}" y="${h * 0.72 + 60}" width="250" height="${h}" rx="6"/>`).join('')}</g>` +
      // purifier unit
      `<rect x="${ux + 10}" y="${uy + 14}" width="${uw}" height="${uh}" rx="28" fill="#000" opacity=".08"/>` +
      `<rect x="${ux}" y="${uy}" width="${uw}" height="${uh}" rx="28" fill="#FFFFFF" stroke="#D6DFDB" stroke-width="3"/>` +
      `<rect x="${ux + 30}" y="${uy + 40}" width="${uw - 60}" height="230" rx="16" fill="${C.water}" opacity=".12"/>` +
      `<rect x="${ux + 60}" y="${uy + 70}" width="${uw - 120}" height="170" rx="12" fill="url(#waterFill)" opacity=".85"/>` +
      `<path d="M${ux + uw / 2} ${uy + 105} c -24 30 -36 48 -36 64 a36 36 0 0 0 72 0 c0 -16 -12 -34 -36 -64Z" fill="#fff" opacity=".85"/>` +
      `<g fill="${C.forest}">${[0, 1, 2].map((i) => `<circle cx="${ux + 110 + i * 40}" cy="${uy + 310}" r="9" opacity="${0.35 + i * 0.25}"/>`).join('')}</g>` +
      `<rect x="${ux + 30}" y="${uy + 345}" width="${uw - 60}" height="10" rx="5" fill="${C.gold}"/>` +
      // tap
      `<rect x="${ux + uw / 2 - 26}" y="${uy + uh}" width="52" height="34" rx="8" fill="${C.steel}"/>` +
      `<rect x="${ux + uw / 2 - 8}" y="${uy + uh + 30}" width="16" height="26" rx="4" fill="${C.steel}"/>` +
      // glass with water
      `<path d="M${ux + uw / 2 - 42} ${h * 0.72 - 120} h84 l-10 120 h-64 Z" fill="#E6F4FA" stroke="#A9CDE0" stroke-width="4"/>` +
      `<path d="M${ux + uw / 2 - 36} ${h * 0.72 - 70} h72 l-6 70 h-60 Z" fill="${C.waterLight}" opacity=".6"/>` +
      // plant
      `<g transform="translate(${w * 0.13} ${h * 0.72})"><rect x="-50" y="-90" width="100" height="90" rx="10" fill="${C.gold}"/>` +
      `<path d="M0 -90 C -60 -160 -70 -220 -20 -260 C -10 -200 -5 -150 0 -90Z" fill="${C.leaf}"/><path d="M0 -90 C 50 -150 90 -190 70 -250 C 30 -210 10 -150 0 -90Z" fill="${C.leafLight}"/></g>` +
      // pipe
      `<path d="M${ux + uw - 40} ${uy} V ${uy - 60} H ${w}" fill="none" stroke="#C7D2CD" stroke-width="12"/>`,
  );
}

function vesselSkid(x, y, n, len = 520) {
  let v = '';
  for (let i = 0; i < n; i++) {
    const yy = y + i * 70;
    v += `<rect x="${x}" y="${yy}" width="${len}" height="52" rx="26" fill="url(#vessel)"/>`;
    v += `<rect x="${x - 14}" y="${yy + 8}" width="22" height="36" rx="6" fill="#E9EEF1" stroke="#9AA7AF" stroke-width="2"/>`;
    v += `<rect x="${x + len - 8}" y="${yy + 8}" width="22" height="36" rx="6" fill="#E9EEF1" stroke="#9AA7AF" stroke-width="2"/>`;
  }
  return v;
}

function commercialRO(w, h, tall = false) {
  const floor = h * (tall ? 0.8 : 0.78);
  const skidX = w * 0.08;
  const skidY = floor - 400;
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#skyWater)"/>` +
      `<rect y="${floor}" width="${w}" height="${h - floor}" fill="#CBD3D0"/>` +
      `<rect y="${floor}" width="${w}" height="10" fill="#AEB8B4"/>` +
      // frame
      `<rect x="${skidX - 30}" y="${skidY - 30}" width="620" height="420" rx="8" fill="none" stroke="${C.steel}" stroke-width="12"/>` +
      `<line x1="${skidX - 30}" y1="${floor}" x2="${skidX - 30}" y2="${skidY - 30}" stroke="${C.steel}" stroke-width="14"/>` +
      `<line x1="${skidX + 590}" y1="${floor}" x2="${skidX + 590}" y2="${skidY - 30}" stroke="${C.steel}" stroke-width="14"/>` +
      vesselSkid(skidX + 20, skidY, 4) +
      // control panel
      `<rect x="${skidX + 60}" y="${skidY + 290}" width="180" height="90" rx="8" fill="#F3F6F7" stroke="#9AA7AF" stroke-width="3"/>` +
      `<rect x="${skidX + 80}" y="${skidY + 305}" width="80" height="26" rx="4" fill="${C.forest}"/>` +
      `<circle cx="${skidX + 195}" cy="${skidY + 318}" r="10" fill="${C.leafLight}"/><circle cx="${skidX + 195}" cy="${skidY + 352}" r="10" fill="${C.gold}"/>` +
      // filter columns
      [0, 1].map((i) => `<g transform="translate(${skidX + 300 + i * 120} ${skidY + 250})"><rect x="0" y="0" width="84" height="${floor - skidY - 250}" rx="42" fill="#1F6D93"/><rect x="18" y="20" width="12" height="${floor - skidY - 300}" rx="6" fill="#fff" opacity=".25"/></g>`).join('') +
      // storage tank
      `<rect x="${w * 0.66}" y="${floor - 470}" width="300" height="470" rx="40" fill="url(#tank)" stroke="#9AA7AF" stroke-width="3"/>` +
      `<rect x="${w * 0.66 + 20}" y="${floor - 260}" width="260" height="240" rx="20" fill="url(#waterFill)" opacity=".35"/>` +
      `<rect x="${w * 0.66 + 40}" y="${floor - 420}" width="14" height="380" rx="7" fill="#fff" opacity=".6"/>` +
      // pipes
      `<path d="M${skidX + 590} ${skidY + 30} H ${w * 0.66 + 150} V ${floor - 470}" fill="none" stroke="#7A8C96" stroke-width="16" stroke-linejoin="round"/>` +
      `<circle cx="${w * 0.66 - 40}" cy="${skidY + 30}" r="20" fill="${C.water}"/>` +
      `<path d="M${w * 0.66 + 300} ${floor - 80} H ${w}" stroke="#7A8C96" stroke-width="16"/>` +
      // droplet badge
      `<g transform="translate(${w * 0.66 + 150} ${floor - 360})"><path d="M0 -42 c -22 28 -32 44 -32 58 a32 32 0 0 0 64 0 c0 -14 -10 -30 -32 -58Z" fill="${C.water}"/></g>`,
  );
}

function stp(w, h) {
  const ground = h * 0.5;
  const tank = (x, y, tw, th, color, bubbles = true) =>
    `<rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="${C.concrete}" stroke="${C.concreteDark}" stroke-width="6"/>` +
    `<rect x="${x + 14}" y="${y + 14}" width="${tw - 28}" height="${th - 28}" fill="${color}"/>` +
    (bubbles
      ? Array.from({ length: 14 }, (_, i) => `<circle cx="${x + 40 + ((i * 53) % (tw - 80))}" cy="${y + 40 + ((i * 37) % (th - 80))}" r="${6 + (i % 3) * 3}" fill="#fff" opacity=".55"/>`).join('')
      : '');
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      sun(w * 0.88, h * 0.12, 36) +
      `<rect x="${w * 0.05}" y="${ground - 260}" width="420" height="260" fill="${C.wall}"/><polygon points="${w * 0.05 - 20},${ground - 260} ${w * 0.05 + 210},${ground - 340} ${w * 0.05 + 440},${ground - 260}" fill="${C.leaf}"/>` +
      Array.from({ length: 3 }, (_, i) => `<rect x="${w * 0.05 + 40 + i * 130}" y="${ground - 200}" width="90" height="70" fill="#BFD9E6"/>`).join('') +
      `<rect y="${ground}" width="${w}" height="${h - ground}" fill="#B7C7B3"/>` +
      // tanks in perspective-ish top view
      tank(w * 0.06, ground + 60, 330, 300, '#7FA97A') +
      tank(w * 0.06 + 360, ground + 60, 330, 300, '#6FA6B5') +
      tank(w * 0.06 + 720, ground + 60, 290, 300, '#9CC7D8', false) +
      // walkway
      `<rect x="${w * 0.06}" y="${ground + 30}" width="1010" height="22" fill="${C.steel}"/>` +
      `<g stroke="${C.steel}" stroke-width="5">${Array.from({ length: 22 }, (_, i) => `<line x1="${w * 0.06 + i * 48}" y1="${ground + 30}" x2="${w * 0.06 + i * 48}" y2="${ground - 4}"/>`).join('')}<line x1="${w * 0.06}" y1="${ground - 4}" x2="${w * 0.06 + 1010}" y2="${ground - 4}"/></g>` +
      // blowers
      [0, 1].map((i) => `<g transform="translate(${w * 0.64 + i * 150} ${ground - 120})"><rect width="120" height="90" rx="10" fill="${C.water}"/><circle cx="60" cy="45" r="28" fill="#0F5D80"/><circle cx="60" cy="45" r="10" fill="#fff" opacity=".6"/><rect x="50" y="90" width="20" height="30" fill="${C.steel}"/></g>`).join('') +
      `<path d="M${w * 0.64 + 60} ${ground} V ${ground + 120} H ${w * 0.06 + 170}" fill="none" stroke="#5E6E77" stroke-width="12"/>`,
  );
}

function etp(w, h) {
  const ground = h * 0.52;
  const cx = w * 0.32;
  const cy = ground + 170;
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>` +
      // factory
      `<g fill="${C.wall2}"><rect x="${w * 0.55}" y="${ground - 250}" width="460" height="250"/></g>` +
      `<path d="M${w * 0.55} ${ground - 250} l 80 -60 v 60 l 80 -60 v 60 l 80 -60 v 60 l 80 -60 v 60 l 80 -60 v 60 l 60 -45 v 45Z" fill="${C.forest}"/>` +
      `<rect x="${w * 0.55 + 380}" y="${ground - 420}" width="40" height="170" fill="${C.concreteDark}"/>` +
      Array.from({ length: 4 }, (_, i) => `<rect x="${w * 0.55 + 30 + i * 105}" y="${ground - 170}" width="70" height="90" fill="#BFD9E6"/>`).join('') +
      `<rect y="${ground}" width="${w}" height="${h - ground}" fill="#BCC8BD"/>` +
      // clarifier
      `<ellipse cx="${cx}" cy="${cy + 40}" rx="300" ry="110" fill="${C.concreteDark}"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="300" ry="110" fill="${C.concrete}"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="268" ry="94" fill="#79A9B9"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="180" ry="62" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="90" ry="31" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/>` +
      `<rect x="${cx - 280}" y="${cy - 10}" width="560" height="18" fill="${C.steel}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="26" fill="${C.forest}"/>` +
      // tanks
      [0, 1, 2].map((i) => `<g transform="translate(${w * 0.62 + i * 130} ${ground + 40})"><rect width="100" height="230" rx="12" fill="url(#tank)" stroke="#9AA7AF" stroke-width="3"/><rect x="0" y="30" width="100" height="10" fill="${[C.water, C.leaf, C.gold][i]}"/></g>`).join('') +
      `<path d="M${cx + 300} ${cy} H ${w * 0.62} " stroke="#5E6E77" stroke-width="14"/>` +
      `<path d="M${w * 0.62 + 50} ${ground + 40} V ${ground - 20} H ${w * 0.62 + 310} V ${ground + 40}" fill="none" stroke="#5E6E77" stroke-width="12"/>`,
  );
}

/* ---------------------------- Brand ---------------------------- */

const logoMark = (size = 512) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}">` +
  `<rect width="48" height="48" rx="11" fill="${C.forest}"/><circle cx="24" cy="21" r="6.5" fill="${C.gold}"/>` +
  `<g stroke="${C.gold}" stroke-width="2.4" stroke-linecap="round"><path d="M24 8.5v3.2M13.4 13l2.2 2.3M34.6 13l-2.2 2.3M9.5 21h3.2M35.3 21h3.2"/></g>` +
  `<path d="M24 26.5c-3.9 4.6-6.2 7.6-6.2 10.4a6.2 6.2 0 0 0 12.4 0c0-2.8-2.3-5.8-6.2-10.4Z" fill="#1E95C8" stroke="${C.forest}" stroke-width="2"/></svg>`;

function ogImage() {
  const w = 1200;
  const h = 630;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" fill="${C.forest}"/>` +
    `<circle cx="1050" cy="120" r="260" fill="${C.gold}" opacity=".08"/><circle cx="1050" cy="120" r="150" fill="${C.gold}" opacity=".1"/>` +
    `<rect x="0" y="${h - 12}" width="${w / 2}" height="12" fill="${C.gold}"/><rect x="${w / 2}" y="${h - 12}" width="${w / 2}" height="12" fill="${C.waterLight}"/>` +
    `<g transform="translate(80 90) scale(2.4)">${logoMark(48).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>` +
    `<text x="80" y="300" font-family="Georgia, serif" font-size="70" font-weight="600" fill="#fff">FBI Solar &amp; Water</text>` +
    `<text x="80" y="370" font-family="Inter, Arial, sans-serif" font-size="34" fill="#fff" opacity=".85">Solar energy and water treatment solutions</text>` +
    `<text x="80" y="420" font-family="Inter, Arial, sans-serif" font-size="34" fill="#fff" opacity=".85">Thindal, Erode, Tamil Nadu · Since 2014</text>` +
    `<text x="80" y="520" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="600" fill="${C.gold}">Rooftop Solar · Solar Water Heaters · RO Purifiers · STP &amp; ETP</text>` +
    `</svg>`
  );
}

/* ---------------------------- Write ---------------------------- */

async function write(rel, content) {
  const file = path.join(pub, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
  return file;
}

// Photos are now real (stock) photos processed by scripts/optimize-images.mjs.
// The illustration builders above are kept as a fallback: to regenerate one, call e.g.
//   await write('images/solar/example.svg', residential(1200, 900));

await write('favicon.svg', logoMark(48));
await sharp(Buffer.from(logoMark(512))).resize(32).png().toFile(path.join(pub, 'favicon-32.png'));
await sharp(Buffer.from(logoMark(512))).resize(180).flatten({ background: C.forest }).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(Buffer.from(logoMark(512))).resize(192).png().toFile(path.join(pub, 'images/branding/logo-192.png'));
await sharp(Buffer.from(logoMark(512))).resize(512).png().toFile(path.join(pub, 'images/branding/logo-512.png'));
await sharp(Buffer.from(ogImage())).png({ compressionLevel: 9 }).toFile(path.join(pub, 'images/branding/og-image.png'));
await write('images/branding/logo-mark.svg', logoMark(48));
console.log('  wrote favicon, touch icon, logos and og-image.png');
