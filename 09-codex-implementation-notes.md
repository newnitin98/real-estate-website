# Freedom Playa — Codex / Developer Implementation Notes

**Brand:** Freedom Playa  
**Purpose:** Technical guidance for building the demo website  
**Target reader:** Developer or Codex agent implementing the design

---

## Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js 14+ (App Router) | Use `/app` directory, not `/pages` |
| Styling | Tailwind CSS v3 | With custom color and font tokens |
| Fonts | Next.js Font Optimization | `next/font/google` — never CDN link |
| Icons | Lucide React | `npm install lucide-react` |
| Animation | Framer Motion | Subtle only — fade-in on scroll, parallax |
| Form | Formspree | Free tier, no backend needed |
| Images | `next/image` | Required — automatic WebP + lazy load |
| Deployment | Vercel | One-click from GitHub |
| Analytics | Vercel Analytics + GA4 | Add GA4 for event tracking |

---

## Project Setup Commands

```bash
npx create-next-app@latest freedom-playa --typescript --tailwind --app --src-dir
cd freedom-playa
npm install framer-motion lucide-react
npm install @formspree/react
```

---

## Tailwind Configuration

```js
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'fp-white':    '#FAFAF8',
        'fp-blue':     '#2B6CB0',
        'fp-teal':     '#1A4A6B',
        'fp-gold':     '#C8A96E',
        'fp-cream':    '#F5EFE6',
        'fp-charcoal': '#3D3D3D',
        'fp-ghost':    '#E8E4DF',
        'fp-whatsapp': '#25D366',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
```

---

## Font Setup

```tsx
// src/app/layout.tsx
import { Inter, Cormorant_Garamond } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-fp-white font-body text-fp-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
```

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with fonts, metadata
│   ├── page.tsx             # Homepage (imports all sections)
│   ├── globals.css          # Tailwind base + custom CSS
│   └── properties/
│       └── page.tsx         # Properties page (future)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky nav with scroll behavior
│   │   └── Footer.tsx       # Deep Teal footer
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Properties.tsx
│   │   ├── Services.tsx
│   │   ├── Lifestyle.tsx
│   │   ├── WhyUs.tsx
│   │   ├── Management.tsx
│   │   ├── LeadForm.tsx
│   │   ├── WhatsAppCTA.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   └── TrustBar.tsx
│   └── ui/
│       ├── PropertyCard.tsx
│       ├── ServiceCard.tsx
│       ├── WhatsAppButton.tsx  # Floating button
│       ├── Eyebrow.tsx
│       └── SectionHeading.tsx
├── lib/
│   └── whatsapp.ts          # WhatsApp URL helpers
└── public/
    ├── images/
    │   ├── hero.webp
    │   ├── properties/
    │   └── lifestyle/
    └── og-image.jpg
```

---

## Metadata (SEO)

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Freedom Playa | Luxury Real Estate in Playa del Carmen, Tulum & Riviera Maya',
  description: 'Discover beachfront villas, oceanfront residences, and investment properties across Playa del Carmen, Tulum, and the Riviera Maya. Freedom Playa connects you with Mexico\'s most coveted coastal lifestyle.',
  keywords: ['luxury real estate playa del carmen', 'tulum villas for sale', 'riviera maya property investment', 'beachfront homes mexico'],
  openGraph: {
    title: 'Freedom Playa | Luxury Real Estate in the Riviera Maya',
    description: 'Beachfront villas, investment condos, and lifestyle properties in Playa del Carmen, Tulum, and the Riviera Maya.',
    url: 'https://freedomplaya.com',
    siteName: 'Freedom Playa',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Freedom Playa | Luxury Real Estate in the Riviera Maya',
    description: 'Beachfront villas, investment condos, and lifestyle properties in Playa del Carmen, Tulum, and the Riviera Maya.',
    images: ['/og-image.jpg'],
  },
}
```

---

## WhatsApp Utility

```ts
// src/lib/whatsapp.ts
const WA_BASE = 'https://wa.me/525567436387'

export function whatsappURL(message: string): string {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`
}

export const WA_LINKS = {
  general:    whatsappURL("Hello Freedom Playa, I'd like to learn more about your properties."),
  hero:       whatsappURL("Hello Freedom Playa, I'd like to explore real estate in the Riviera Maya."),
  management: whatsappURL("Hi, I own a property and I'd like to discuss rental management options."),
  property:   (name: string) => whatsappURL(`Hi, I'm interested in ${name}. Can you share details?`),
}
```

---

## Floating WhatsApp Button

```tsx
// src/components/ui/WhatsAppButton.tsx
import { MessageCircle } from 'lucide-react'
import { WA_LINKS } from '@/lib/whatsapp'

export function WhatsAppButton() {
  return (
    <a
      href={WA_LINKS.general}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Freedom Playa on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-fp-whatsapp text-white 
                 rounded-full px-4 py-3 shadow-lg hover:shadow-xl hover:scale-105 
                 transition-all duration-200 font-body font-600 text-sm"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  )
}
```

---

## Scroll Animation Pattern

```tsx
// For any section — use Framer Motion
import { motion } from 'framer-motion'

const fadeInUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Usage
<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-80px' }}
>
  {children}
</motion.div>
```

---

## Hero Parallax (CSS-only, performant)

```tsx
// Hero section — use CSS background-attachment for parallax
// Avoid JS-based parallax — it causes layout thrashing on mobile

<section
  className="relative h-screen bg-cover bg-center"
  style={{
    backgroundImage: 'url(/images/hero.webp)',
    backgroundAttachment: 'fixed',  // CSS parallax
  }}
>
  {/* overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-fp-white/80 via-transparent to-transparent" />
  {/* content */}
</section>
```

**Note:** `background-attachment: fixed` does not work on iOS Safari. Use a JS-based parallax with Framer Motion for cross-platform support, or disable parallax on mobile with a `@media` override.

---

## Lead Form Setup (Formspree)

```tsx
// src/components/sections/LeadForm.tsx
'use client'
import { useForm, ValidationError } from '@formspree/react'

export function LeadForm() {
  const [state, handleSubmit] = useForm('YOUR_FORMSPREE_ID')  // Replace with real ID

  if (state.succeeded) {
    return (
      <p className="text-white text-center font-body text-lg">
        Thank you. We'll be in touch shortly — usually within a few hours.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 
                   text-white placeholder-white/60 font-body focus:outline-none 
                   focus:border-white"
      />
      <input
        type="email"
        name="email"
        placeholder="your@email.com"
        required
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 
                   text-white placeholder-white/60 font-body focus:outline-none 
                   focus:border-white"
      />
      {/* Add remaining fields per 02-homepage-content.md */}
      <button
        type="submit"
        disabled={state.submitting}
        className="w-full py-4 bg-white text-fp-blue font-body font-semibold 
                   text-sm uppercase tracking-wider rounded-lg hover:bg-fp-cream 
                   transition-colors duration-200"
      >
        Send My Inquiry →
      </button>
    </form>
  )
}
```

**Formspree setup:**
1. Go to formspree.io, create free account
2. Create new form → get the form ID
3. Replace `'YOUR_FORMSPREE_ID'` with the actual ID
4. Configure email notifications to info@freedomplaya.com

---

## Navbar Scroll Behavior

```tsx
'use client'
import { useEffect, useState } from 'react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-sm shadow-sm' 
        : 'bg-transparent'
    }`}>
      {/* nav content */}
    </nav>
  )
}
```

---

## Structured Data

```tsx
// src/app/layout.tsx — add inside <head> via script tag
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Freedom Playa',
  url: 'https://freedomplaya.com',
  telephone: '+52-55-6743-6387',
  email: 'info@freedomplaya.com',
  description: 'Luxury real estate advisory in Playa del Carmen, Tulum, and the Riviera Maya.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Playa del Carmen',
    addressRegion: 'Quintana Roo',
    addressCountry: 'MX',
  },
  areaServed: ['Playa del Carmen', 'Tulum', 'Riviera Maya'],
}

// In layout.tsx:
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
/>
```

---

## Performance Checklist

- [ ] Hero image preloaded: `<link rel="preload" as="image" href="/images/hero.webp">`
- [ ] All `next/image` components have explicit `width` and `height`
- [ ] Hero uses `priority` prop on `next/image`
- [ ] Fonts use `display: 'swap'`
- [ ] No render-blocking scripts
- [ ] Framer Motion animations trigger `once: true` (no re-animation on scroll back)
- [ ] WhatsApp button uses `rel="noopener noreferrer"` on all external links
- [ ] Form has proper `aria-label` and `required` attributes
- [ ] Color contrast verified (see 03-color-palette.md)

---

## Deployment (Vercel)

```bash
# From project root
git init
git add .
git commit -m "Initial Freedom Playa demo"
# Push to GitHub, then import at vercel.com
# Or: npx vercel --prod
```

**Environment variables to set in Vercel:**
```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id
NEXT_PUBLIC_WA_NUMBER=525567436387
```

---

## Demo vs Production Differences

| Feature | Demo | Production |
|---|---|---|
| Property listings | Hardcoded sample cards | CMS (Sanity/Contentful) |
| Images | Unsplash placeholders | Licensed/client photos |
| Testimonials | Placeholder copy | Real client reviews |
| Form | Formspree free | Formspree paid or custom API |
| Analytics | None / basic | GA4 + Vercel Analytics |
| Domain | `*.vercel.app` | `freedomplaya.com` |
| Sitemap | Optional | Required (`next-sitemap`) |
| Spanish | Not included | Phase 2 |
| Cookie banner | Optional | Required (GDPR/LGPD) |

---

*Codex Implementation Notes v1.0 — Freedom Playa — May 2025*
