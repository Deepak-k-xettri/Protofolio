# VYXO.

Personal website for **Deepak (VYXO)** — a curious Grade 12 student in Nepal exploring hardware, Linux, software, customization, web development, and building thoughtful digital experiences.

## Highlights

- **Editorial Monochrome Identity**: Charcoal surfaces (`#151719` / `#202326`), off-white typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), and a real-time Three.js hero sculpture with a crisp high-resolution fallback.
- **Interactive Hardware & Software Explorers**: Code-split, lazy-loaded full-screen views with an interactive system block diagram, Arch Linux / Hyprland workspace previews, keyboard navigation (`ArrowUp` / `ArrowDown` / `Escape`), and direct view switching.
- **Filterable Explorations Showcase**: Category filter pills, interactive technology tag filters, and an accessible modal dialog with `Previous` / `Next` navigation.
- **Motion & Accessibility**: Purposeful transitions respecting `prefers-reduced-motion`, visible focus indicators, skip navigation link, and semantic landmarks.
- **Honest Content Placeholders**: No invented achievements, completed claims, emails, social handles, or fake domains.

## Tech Stack

- React 19 & TypeScript
- Vite 8 (Rolldown bundler with manual vendor chunking)
- Tailwind CSS v4
- Framer Motion
- Three.js
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Scripts

```bash
# Run unit tests for pure logic helpers
npx --yes tsx --test src/utils/portfolioLogic.test.ts

# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build
```

## Where to Edit Content

- **Identity, storytelling, interests, philosophy, journey, contact placeholders**: `src/data/content.ts`
- **Hardware topics, Software topics, and Project Showcase entries**: `src/data/showcase.ts`
- **Visual assets**: `src/assets/images/` (optimized progressive JPEGs)
- **SEO metadata, Open Graph tags, and Schema.org JSON-LD**: `index.html`
- **Favicon, Web App Manifest, and robots.txt**: `public/`

When adding external links (`githubUrl`, `liveUrl`) in `src/data/showcase.ts`, only `http://` and `https://` URLs are rendered, and links automatically include `rel="noopener noreferrer"`.

## Environment Variables

See `.env.example` for template runtime variables. The static frontend site does not require any API keys to build or render.

### Contact form email delivery

The `/api/contact` Vercel Function sends contact form submissions through Resend to `deepak.k.xettri@gmail.com`. The visitor's address is set as `Reply-To`, so replying to the message goes back to them. The form also validates submissions on the server and uses a hidden honeypot field to filter basic bot submissions.

The endpoint allows five requests per visitor IP in each ten-minute window. It stores counters in Upstash Redis, so the limit is shared across serverless instances.

To enable the contact form on Vercel:

1. Create an Upstash Redis database and copy its REST URL and token.
2. Create a Resend account and an API key.
3. Add `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and `RESEND_API_KEY` to the Vercel project's Environment Variables, then redeploy.
4. The default sender (`onboarding@resend.dev`) can send only to the email address associated with your Resend account. If that is not `deepak.k.xettri@gmail.com`, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that verified domain. `CONTACT_TO_EMAIL` can be set to change the receiving address.

Keep all three service credentials in Vercel's server environment variables. Do not add them to client-side `VITE_` variables.

## Post-Domain SEO Checklist

Once you connect a real production domain:

1. Uncomment and update the canonical `<link rel="canonical">`, `og:url`, and `twitter:image` / `og:image` tags in `index.html` (and add a dedicated `1200×630` social share image at `public/og-image.jpg`).
2. Add your real `url` and verified `sameAs` profile links to the JSON-LD block in `index.html`.
3. Create `public/sitemap.xml` referencing your real domain and uncomment the `Sitemap:` line in `public/robots.txt`.

## Deployment

This project builds to a static `dist/` folder with `npm run build` and can be deployed to any static host:

- **Cloudflare Pages**: Connect your repository, set build command to `npm run build` and output directory to `dist`.
- **Vercel**: Import your repository (Vite preset detected automatically), build command `npm run build`, output directory `dist`.
- **Netlify**: Set build command `npm run build` and publish directory `dist`.
- **AI Studio Publish**: Use the Publish action inside AI Studio when ready to share publicly.

The contact email endpoint in `api/contact.ts` runs as a Vercel Function. Other static hosts need an equivalent serverless function before contact form delivery will work there.
