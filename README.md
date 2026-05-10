# Freedom Playa

Premium demo website for Freedom Playa / Letitia, built with Next.js App Router, TypeScript, and Tailwind CSS. The repository is prepared for GitHub push and Vercel deployment.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Vercel-ready metadata, sitemap, robots, and social cards
- Optional Formspree contact form delivery

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the example env file to `.env.local`:

```bash
# macOS / Linux
cp .env.example .env.local

# Windows PowerShell
Copy-Item .env.example .env.local
```

3. Start the local development server:

```bash
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Environment Variables

See [.env.example](.env.example).

- `NEXT_PUBLIC_SITE_URL`
  Use the final production origin, including `https://`.
  Example: `https://freedomplaya.com`

- `NEXT_PUBLIC_FORMSPREE_ID`
  Optional.
  When set, the contact form posts to Formspree in production.
  When omitted, the form stays in demo mode and shows a success state without external submission.

## Local Run

```bash
npm run dev
```

## Production Build

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Production Deploy

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Add production environment variables from `.env.example`.
4. Trigger the deployment.
5. Confirm `robots.txt`, `sitemap.xml`, favicon, and social cards after the first production deploy.

Detailed deployment notes live in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Demo Notice

- Property listings are demo/sample content, not live inventory.
- Testimonials are illustrative placeholders until replaced with real reviews.
- Privacy, terms, and cookie pages are placeholder legal copy and must be replaced before public production launch.

## Project Notes

- WhatsApp CTAs use `https://wa.me/525567436387` with prefilled messages.
- Email CTAs use `mailto:info@freedomplaya.com`.
- Metadata, schema, Open Graph, Twitter cards, `robots.txt`, and `sitemap.xml` are included.
- Primary editable content is centralized in [src/lib/site-data.ts](src/lib/site-data.ts).

## Repository Documents

- [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [01-full-prd.md](01-full-prd.md)
- [02-homepage-content.md](02-homepage-content.md)
- [03-color-palette.md](03-color-palette.md)
- [04-typography.md](04-typography.md)
- [05-image-style-guide.md](05-image-style-guide.md)
- [06-seo.md](06-seo.md)
- [07-cta-wording.md](07-cta-wording.md)
- [08-property-cards.md](08-property-cards.md)
- [09-codex-implementation-notes.md](09-codex-implementation-notes.md)
