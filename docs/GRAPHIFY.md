# Component Architecture Graph

## Pages
- `src/app/page.tsx`: Main single-page application orchestrating the sections.
- `src/app/layout.tsx`: Root layout including SEO metadata, Navbar, Footer, WhatsApp Button, and Schema script.

## UI Components
- `src/components/layout/Navbar.tsx`: Sticky navigation with internal anchor links.
- `src/components/layout/Footer.tsx`: Comprehensive footer with brand links and trust indicators.
- `src/components/ui/PropertyCard.tsx`: Reusable card for real estate listings, passing data from `site-data.ts`.
- `src/components/ui/SectionHeader.tsx`: Reusable header with display typography.
- `src/components/ui/Button.tsx`: Themed interactive button.

## Sections (Top to Bottom)
- `Hero.tsx`: Immersive full-screen visual introduction.
- `TrustBar.tsx`: Icon-based credibility row.
- `AboutSection.tsx`: Brand intro block.
- `FeaturedPropertiesSection.tsx`: Grid of `PropertyCard` components.
- `ServicesSection.tsx`: Buy, Sell, Rent service cards.
- `LifestyleSection.tsx`: Riviera Maya location sell.
- `WhyChooseSection.tsx`: Trust propositions.
- `ManagementSection.tsx`: Property management offering.
- `LeadCaptureSection.tsx`: Demo-ready Formspree form.
- `WhatsAppBanner.tsx`: High-contrast secondary CTA block.
- `TestimonialsSection.tsx`: Carousel of placeholder quotes.
- `FAQSection.tsx`: Accordion-based common questions.

## Configuration & Data
- `src/lib/site-data.ts`: Central source of truth for all copy, listings, and nav data.
- `src/lib/whatsapp.ts`: Utility for generating WhatsApp click-to-chat links with pre-filled messages.
