/**
 * Regenerates the static brand files in public/ from src/lib/logo.mjs:
 *   logo.svg, logo-mark.svg, favicon.svg, favicon-32.png,
 *   apple-touch-icon.png, og-default.png (1200x630 social share image)
 *
 * Run with: npm run brand-assets
 * Note: PNGs are rendered without the web font, so the wordmark uses the
 * closest installed serif (e.g. Georgia).
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { BRAND, MARK_W, MARK_H, FULL_H, markMarkup, wordmarkMarkup } from '../src/lib/logo.mjs';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const serif = "'Noto Serif', Georgia, 'Times New Roman', serif";

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_W} ${FULL_H}" role="img" aria-label="Harleigh Dover"><title>Harleigh Dover</title>${markMarkup({ id: 'hd' })}${wordmarkMarkup({ fontFamily: serif })}</svg>\n`;

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_W} ${MARK_H}" role="img" aria-label="Harleigh Dover"><title>Harleigh Dover</title>${markMarkup({ id: 'hdm' })}</svg>\n`;

// Favicon: the truss simplified to read at 16px, on a wine tile.
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${BRAND.wine}"/><rect x="8" y="13" width="48" height="6" fill="#fff"/><rect x="8" y="45" width="48" height="6" fill="#fff"/><path d="M10 24h44v16H10z" fill="none" stroke="#c9b8bc" stroke-width="3"/><path d="M14 24l12 16M26 24l12 16M38 40l12-16M26 40l12-16" stroke="#c9b8bc" stroke-width="3" stroke-linecap="square"/></svg>\n`;

// Open Graph image, 1200x630
const ogScale = 0.95;
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf8f5"/>
  <g transform="translate(${(1200 - MARK_W * ogScale) / 2} 110) scale(${ogScale})">
    ${markMarkup({ id: 'og' })}${wordmarkMarkup({ fontFamily: serif })}
  </g>
  <text x="600" y="480" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#1f1f1f">Tax preparation · Bookkeeping · Payroll · Tax planning</text>
  <rect y="606" width="1200" height="24" fill="${BRAND.wine}"/>
</svg>`;

await writeFile(out('logo.svg'), logoSvg);
await writeFile(out('logo-mark.svg'), markSvg);
await writeFile(out('favicon.svg'), faviconSvg);
await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(Buffer.from(faviconSvg.replace('rx="10"', 'rx="0"')))
  .resize(180, 180)
  .png()
  .toFile(out('apple-touch-icon.png'));
await sharp(Buffer.from(ogSvg)).png().toFile(out('og-default.png'));

console.log('Brand assets written to public/');
