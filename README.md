# Harleigh Dover website

A fast, accessible static website for Harleigh Dover, built with [Astro](https://astro.build) and hosted on [Cloudflare Pages](https://pages.cloudflare.com).

- **Pages:** Home, Services (plus one page per service), About, Contact, Privacy Policy, Disclaimer, 404
- **Contact form:** [Web3Forms](https://web3forms.com), with no server needed
- **JavaScript:** only the contact form's small validation/sending script. Everything else, including the mobile menu, works without it.

---

## 1. Editing content (no coding needed)

**Everything you'll normally change lives in `src/content/`.** The rest of the project is layout and styling.

| What you want to change | File |
| --- | --- |
| Phone, email, address, hours, social links | `src/content/site/settings.md` |
| Home page: hero, credentials bar, "Why clients choose us", testimonials, closing call-to-action | `src/content/home/home.md` |
| A service | `src/content/services/<service-name>.md` |
| About page | `src/content/pages/about.md` |
| Privacy Policy | `src/content/pages/privacy-policy.md` |
| Disclaimer | `src/content/pages/disclaimer.md` |

### How the files are laid out

Each file starts with a block between two `---` lines. These are the **settings** (called "frontmatter"):

```markdown
---
title: "Bookkeeping"
summary: "Monthly or quarterly bookkeeping that keeps your records clean."
icon: ledger
order: 3
---

Everything below the second --- line is the page text, written in Markdown.

## This is a heading

- This is a bullet point
- **This is bold**, and [this is a link](/contact/).
```

**Rules for the settings block:**

- Keep the indentation (spaces at the start of lines) exactly as it is. Use spaces, never tabs.
- Put text inside `"double quotes"`, especially if it contains a colon (`:`) or starts with a special character.
- Lines starting with `#` are notes to you; the website ignores them.
- If you make a mistake, the build stops and tells you which file and line to fix, so the live site won't break.

### Adding a new service

1. Copy an existing file in `src/content/services/`, for example `payroll.md`.
2. Rename it. The file name becomes the web address: `estate-tax.md` becomes `/services/estate-tax/`. Use lowercase letters and hyphens only.
3. Edit the `title`, `summary` (under 200 characters, shown on cards), `icon`, `order` (position in lists) and `highlights`.
4. Write the page text below the second `---`.

It appears automatically on the home page, the Services page, the footer and the contact form's dropdown.

To hide a service without deleting it, add `draft: true` to its settings.

**Available icons:** `document`, `building`, `ledger`, `payroll`, `chart`, `shield`, `handshake`, `clock`, `lock`, `chat`, `calendar`, `award`, `check`, `people`, `laptop`, `scale`

### Finding placeholder text

Placeholder copy is marked **TODO**. To list every one that's left:

```bash
npm run todo
```

> ⚠️ **Before launch:** replace every TODO. In particular, publish only credentials you currently hold, and only **real testimonials used with the client's written permission**. Invented testimonials are misleading and may break FTC and professional advertising rules. Have the Privacy Policy and Disclaimer reviewed by your attorney.

### Editing on GitHub (no software to install)

Once the site is on GitHub (see Deploying below), you can open any file in `src/content/` on github.com, click the pencil icon, make your change and click **Commit changes**. Cloudflare rebuilds and publishes the site automatically in about a minute.

---

## 2. Running the site on your computer (developers)

Requires **Node.js 22.23 or newer** (see `.nvmrc`).

```bash
nvm use
```

```bash
npm install
```

```bash
cp .env.example .env
```

Then put your Web3Forms access key into `.env`.

```bash
npm run dev
```

Open http://localhost:4321. Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run check` | Type-checks the project |
| `npm run todo` | Lists remaining TODO placeholders in content |
| `npm run brand-assets` | Regenerates the color and white logos, favicons and the social share image |

---

## 3. Deploying to Cloudflare Pages

1. Put the project in a Git repository and push it to GitHub or GitLab.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and choose the repository.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Under **Environment variables** (for both Production and Preview) add:
   - `PUBLIC_WEB3FORMS_KEY` = your Web3Forms access key
   - `NODE_VERSION` = `22` (only if the build reports an old Node version; `.nvmrc` normally handles this)
5. Click **Save and Deploy**.
6. Add your domain under **Custom domains**.
7. In `astro.config.mjs`, set `SITE_URL` to your real domain (for example `https://www.harleighdover.com`). This is used for canonical links, social sharing tags, `sitemap-index.xml` and `robots.txt`.

Every push to the main branch redeploys the site. Other branches get preview URLs.

> The Web3Forms key is read **at build time**. If you change it in Cloudflare, trigger a new deployment.

### Contact form setup (Web3Forms)

1. Go to https://web3forms.com, enter the email address that should receive inquiries, and copy the access key they send you.
2. Add it as `PUBLIC_WEB3FORMS_KEY` (above). The key is public by design: it only lets people send messages to your inbox.
3. In the Web3Forms dashboard, consider restricting submissions to your domain.

How the form behaves:

- **Client-side validation** with clear, accessible error messages. It also blocks messages that look like they contain an SSN or EIN.
- **Honeypot** field (`botcheck`) to catch spam bots.
- Success and error messages appear **on the same page**.
- If JavaScript is off, the form still works: Web3Forms redirects to `/contact/thank-you/`.
- Links like `/contact/?service=bookkeeping` pre-select that service in the dropdown. Each service page uses this.

---

## 4. Project structure

```
src/
  content/              ← all editable content (see section 1)
  content.config.ts     ← checks content files for mistakes at build time
  components/           ← Header, Footer, Logo, Icon, SEO tags, cards, contact form
  layouts/              ← page shells (BaseLayout, ProseLayout)
  lib/                  ← logo geometry and content helpers
  pages/                ← one file per URL
  styles/global.css     ← colours, fonts, spacing (design tokens at the top)
public/                 ← files served as-is: logo, favicons, share image, _headers
scripts/                ← brand asset generator
```

The photo backgrounds and image sections use generated placeholder photography in
`public/images/`. Replace the About portrait with an approved portrait of the founder
or team before presenting it as firm photography.

## 5. Design notes

- **Colours:** wine `#550115` for headings, buttons, links and footer accents. Grey `#939292` only for borders, icons and dividers (it is too light for text). Body text is `#1f1f1f` on white or warm off-white `#faf8f5`.
- **Fonts (self-hosted via Fontsource):** Noto Serif for headings (close to the logo wordmark), Source Sans 3 for body text. No requests go to Google Fonts.
- **Logo:** `src/lib/logo.mjs` is a vector recreation of the supplied logo, used for the header, footer, favicon and share image. Run `npm run brand-assets` after editing the artwork.
- **Accessibility (WCAG 2.2 AA):** skip link, visible focus outlines, labelled landmarks, native `<details>` mobile menu, 48px touch targets, contrast-checked colours, form errors linked to fields, and reduced-motion support.
- **SEO:** per-page titles and descriptions, canonical URLs, Open Graph and Twitter tags, `AccountingService` structured data on the home page, sitemap and robots.txt.
- **Security headers and caching:** `public/_headers` (Cloudflare Pages).
- **Icons:** hand-drawn in the style of [Lucide](https://lucide.dev) (ISC licence).
