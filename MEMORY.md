# Project Memory

## Key Architectural Decisions
- **Framework**: Next.js App Router for SEO benefits, fast routing, and seamless layout handling.
- **Styling**: Tailwind CSS v4 for utility-first styling. A custom `fp-*` color palette is defined in `globals.css` to enforce the brand system.
- **Data Layer**: Centralized static data in `src/lib/site-data.ts`. This acts as a pseudo-CMS for the demo.
- **Contact Flow**: The site prioritizes WhatsApp for immediate communication (`FloatingWhatsAppButton.tsx`, `WhatsAppBanner.tsx`).

## Recent Changes & AI Context
- **Images**: Placeholder SVG files were replaced with high-quality AI-generated `.png` files (Hero, Lifestyle, Properties) to achieve a more realistic demo state.
- **AI Docs**: Added `AI_CONTEXT.md` and updated `AGENTS.md` to ensure any future AI interventions maintain the project's premium aesthetic and technical standards.
