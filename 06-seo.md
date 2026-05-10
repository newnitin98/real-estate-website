# Freedom Playa — SEO Strategy & Meta Content

**Brand:** Freedom Playa  
**Target Market:** International buyers and renters searching for Riviera Maya properties

---

## Page Titles

### Homepage
```
Freedom Playa | Luxury Real Estate in Playa del Carmen, Tulum & Riviera Maya
```
Character count: 72 (under 60 is ideal for display; this is acceptable for a brand title)

### Properties Page
```
Properties for Sale & Rent | Freedom Playa — Riviera Maya Real Estate
```

### Services Page
```
Buy, Sell & Rent in the Riviera Maya | Freedom Playa
```

### About Page
```
About Freedom Playa | Local Real Estate Experts in Playa del Carmen
```

### Contact Page
```
Contact Freedom Playa | WhatsApp, Email & Inquiry Form
```

### Riviera Maya Guide
```
Living in the Riviera Maya | Playa del Carmen, Tulum & Beyond | Freedom Playa
```

---

## Meta Descriptions

### Homepage
```
Discover beachfront villas, oceanfront residences, and investment properties across 
Playa del Carmen, Tulum, and the Riviera Maya. Freedom Playa connects you with 
Mexico's most coveted coastal lifestyle. Explore now.
```
Character count: 198 (target: under 155–160 for full display)

**Condensed version (155 chars):**
```
Luxury real estate in Playa del Carmen, Tulum & Riviera Maya. Beachfront villas, 
investment condos, and rental properties. Local experts. Contact Freedom Playa.
```

### Properties Page
```
Browse beachfront villas, jungle retreats, and investment condos in Playa del Carmen 
and Tulum. All properties handpicked by Freedom Playa's local real estate team.
```

### About Page
```
Freedom Playa is a real estate advisory based in Playa del Carmen, helping international 
buyers, sellers, and investors navigate Mexico's Riviera Maya property market.
```

---

## Primary H1 Tags

| Page | H1 |
|---|---|
| Homepage | Your Life on Mexico's Caribbean Coast Starts Here |
| Properties | Curated Properties in Playa del Carmen, Tulum & Riviera Maya |
| Services | Real Estate Services Tailored to Your Goals |
| About | We Know This Coast. We'll Help You Call It Home. |
| Contact | Get in Touch with Freedom Playa |

---

## Target Keywords

### Tier 1 — Highest Priority
```
luxury real estate playa del carmen
tulum villas for sale
riviera maya property investment
beachfront homes mexico
playa del carmen real estate agency
```

### Tier 2 — Secondary
```
buy property in mexico as a foreigner
tulum real estate for sale
playa del carmen condos for sale
mexico beachfront property investment
riviera maya rental properties
property management tulum
```

### Tier 3 — Long-tail / High intent
```
how to buy property in playa del carmen as a canadian
fideicomiso explained mexico real estate
investment property tulum rental income
playa del carmen vs tulum real estate
riviera maya condo for sale under 300000
```

### Local / Spanish hybrid (bilingual SEO)
```
bienes raíces playa del carmen
villas tulum venta
propiedades riviera maya
apartamentos playa del carmen renta
```

---

## Open Graph Tags (Social Sharing)

```html
<meta property="og:title" content="Freedom Playa | Luxury Real Estate in the Riviera Maya" />
<meta property="og:description" content="Discover beachfront villas, investment condos, and lifestyle properties in Playa del Carmen, Tulum, and the Riviera Maya." />
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:url" content="https://freedomplaya.com" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="en_US" />
<meta property="og:site_name" content="Freedom Playa" />
```

**OG Image spec:** 1200×630px, shows brand name + hero property image + "Playa del Carmen · Tulum · Riviera Maya" tagline

---

## Twitter / X Card Tags

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Freedom Playa | Luxury Real Estate in the Riviera Maya" />
<meta name="twitter:description" content="Beachfront villas, investment condos, and lifestyle properties in Playa del Carmen, Tulum, and the Riviera Maya." />
<meta name="twitter:image" content="/og-image.jpg" />
```

---

## Structured Data / Schema Markup

### RealEstateAgent Schema
```json
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Freedom Playa",
  "url": "https://freedomplaya.com",
  "logo": "https://freedomplaya.com/logo.png",
  "description": "Luxury real estate advisory in Playa del Carmen, Tulum, and the Riviera Maya, Mexico.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Playa del Carmen",
    "addressRegion": "Quintana Roo",
    "addressCountry": "MX"
  },
  "telephone": "+52-55-6743-6387",
  "email": "info@freedomplaya.com",
  "areaServed": ["Playa del Carmen", "Tulum", "Riviera Maya", "Quintana Roo"],
  "sameAs": [
    "https://www.instagram.com/freedomplaya",
    "https://www.facebook.com/freedomplaya"
  ]
}
```

### FAQPage Schema (auto-generate from FAQ section)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can foreigners buy property in Mexico?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Foreign nationals can purchase property in Mexico, including in coastal zones, through a fideicomiso (bank trust) or by forming a Mexican corporation."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between buying in Playa del Carmen vs Tulum?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Playa del Carmen is more established — walkable, urban, high rental demand year-round. Tulum is growing rapidly, more eco-luxury in character, and attracts a bohemian international crowd."
      }
    }
  ]
}
```

---

## Technical SEO Checklist

- [ ] `sitemap.xml` auto-generated (Next.js `next-sitemap` package)
- [ ] `robots.txt` — allow all, disallow `/api/`
- [ ] Canonical tags on all pages
- [ ] Lang attribute: `<html lang="en">`
- [ ] `hreflang` tags when Spanish version is added
- [ ] All images have descriptive `alt` attributes
- [ ] No orphan pages (all pages linked from nav or footer)
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
- [ ] Mobile-first responsive (Google indexes mobile version)
- [ ] HTTPS (Vercel provides SSL automatically)
- [ ] Preconnect to Google Fonts: `<link rel="preconnect" href="https://fonts.googleapis.com">`

---

## Local SEO (Future)

- Register on Google Business Profile as "Freedom Playa — Real Estate Agency"
- Category: Real Estate Agency
- Service area: Playa del Carmen, Tulum, Riviera Maya
- Add photos: property images, team photos, office
- Collect Google Reviews (link on website footer)
- NAP consistency: Name, Address, Phone identical everywhere

---

*SEO Strategy v1.0 — Freedom Playa — May 2025*
