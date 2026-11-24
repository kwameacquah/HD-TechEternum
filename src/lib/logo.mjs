/**
 * Harleigh Dover logo geometry: a single source of truth used by
 * src/components/Logo.astro (inline SVG in the page) and
 * scripts/make-brand-assets.mjs (public/logo.svg, favicons, Open Graph image).
 *
 * The mark is a vector recreation of the supplied JPG: two wine bars framing
 * a grey lattice truss with a slanted left end and a chamfered right end.
 */

export const BRAND = {
  wine: '#550115',
  grey: '#939292',
};

/** Mark-only canvas */
export const MARK_W = 820;
export const MARK_H = 204;
/** Full logo (mark + wordmark) canvas */
export const FULL_H = 312;

const STROKE = 12;
const TOP = 46; // centre line of the top chord
const BOTTOM = 164; // centre line of the bottom chord
const RISE = BOTTOM - TOP;
const RUN = 135; // horizontal travel of each diagonal across the truss
const BACK = [75, 150, 225, 525, 600, 675]; // "\" diagonals: x where they meet the top chord
const FORWARD = [250, 325, 400, 475]; // "/" diagonals: x where they meet the bottom chord

const ext = 20; // extend diagonals past the chords; the clip trims them cleanly
const dx = (ext * RUN) / RISE;

const backPaths = BACK.map(
  (x) => `M${(x - dx).toFixed(1)} ${TOP - ext}L${(x + RUN + dx).toFixed(1)} ${BOTTOM + ext}`,
);
const forwardPaths = FORWARD.map(
  (x) => `M${(x - dx).toFixed(1)} ${BOTTOM + ext}L${(x + RUN + dx).toFixed(1)} ${TOP - ext}`,
);

export const LATTICE_D = [...backPaths, ...forwardPaths].join('');
export const FRAME_D = `M0 ${TOP}H814V150L800 ${BOTTOM}H0M0 ${TOP}L${RUN} ${BOTTOM}`;
export const CLIP_POINTS = `0,${TOP} 814,${TOP} 814,150 800,${BOTTOM} ${RUN},${BOTTOM}`;

/**
 * Inner SVG markup for the mark (no <svg> wrapper).
 * @param {{ bar?: string, truss?: string, id?: string }} opts
 */
export function markMarkup({ bar = BRAND.wine, truss = BRAND.grey, id = 'hd' } = {}) {
  return [
    `<defs><clipPath id="${id}-truss"><polygon points="${CLIP_POINTS}"/></clipPath></defs>`,
    `<rect x="0" y="0" width="${MARK_W}" height="26" fill="${bar}"/>`,
    `<rect x="0" y="178" width="${MARK_W}" height="26" fill="${bar}"/>`,
    `<path d="${LATTICE_D}" stroke="${truss}" stroke-width="${STROKE}" fill="none" clip-path="url(#${id}-truss)"/>`,
    `<path d="${FRAME_D}" stroke="${truss}" stroke-width="${STROKE}" fill="none" stroke-linejoin="miter"/>`,
  ].join('');
}

/**
 * Wordmark text, sized to the full width of the mark.
 * @param {{ color?: string, fontFamily?: string }} opts
 */
export function wordmarkMarkup({
  color = BRAND.wine,
  fontFamily = "'Noto Serif Variable', 'Noto Serif', Georgia, 'Times New Roman', serif",
} = {}) {
  return `<text x="${MARK_W / 2}" y="300" text-anchor="middle" textLength="${MARK_W - 8}" lengthAdjust="spacing" font-family="${fontFamily.replace(/"/g, "'")}" font-size="78" font-weight="600" fill="${color}">HARLEIGH DOVER</text>`;
}
