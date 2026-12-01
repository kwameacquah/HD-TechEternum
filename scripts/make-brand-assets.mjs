/**
 * Regenerates the static brand files in public/ from src/lib/logo.mjs:
 *   logo.svg, logo-white.svg, logo-mark.svg, favicon.svg, favicon-32.png,
 *   apple-touch-icon.png, og-default.png (1200x630 social share image)
 *
 * Run with: npm run brand-assets
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { BRAND, MARK_W, MARK_H, FULL_H, markMarkup, wordmarkMarkup } from '../src/lib/logo.mjs';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_W} ${FULL_H}" role="img" aria-label="Harleigh Dover"><title>Harleigh Dover</title>${markMarkup({ id: 'hd' })}${wordmarkMarkup()}</svg>\n`;

const whiteLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_W} ${FULL_H}" role="img" aria-label="Harleigh Dover"><title>Harleigh Dover</title>${markMarkup({ id: 'hd-white', bar: '#fff', truss: '#fff' })}${wordmarkMarkup({ color: '#fff' })}</svg>\n`;

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_W} ${MARK_H}" role="img" aria-label="Harleigh Dover"><title>Harleigh Dover</title>${markMarkup({ id: 'hdm' })}</svg>\n`;

// Reduce the number of diagonals so the truss stays distinct at 16px.
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="10" fill="#faf8f5"/>
  <path d="M4 16h56v6H4zM4 42h56v6H4z" fill="${BRAND.wine}"/>
  <path d="M7 22l20 20M18 22l20 20M22 42l20-20M29 22l20 20M40 22l17 17" fill="none" stroke="${BRAND.grey}" stroke-width="4"/>
</svg>\n`;

// Open Graph image, 1200x630
const ogScale = 2.1;
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf8f5"/>
  <g transform="translate(${(1200 - MARK_W * ogScale) / 2} 110) scale(${ogScale})">
    ${markMarkup({ id: 'og' })}${wordmarkMarkup()}
  </g>
  <text x="600" y="480" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#1f1f1f">Tax preparation · Bookkeeping · Payroll · Tax planning</text>
  <rect y="606" width="1200" height="24" fill="${BRAND.wine}"/>
</svg>`;

await writeFile(out('logo.svg'), logoSvg);
await writeFile(out('logo-white.svg'), whiteLogoSvg);
await writeFile(out('logo-mark.svg'), markSvg);
await writeFile(out('favicon.svg'), faviconSvg);
await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(Buffer.from(faviconSvg.replace('rx="10"', 'rx="0"')))
  .resize(180, 180)
  .png()
  .toFile(out('apple-touch-icon.png'));
await sharp(Buffer.from(ogSvg)).png().toFile(out('og-default.png'));

console.log('Brand assets written to public/');
