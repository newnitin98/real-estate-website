# Freedom Playa — Typography System

**Brand:** Freedom Playa  
**Design Direction:** Elegant serif for presence, clean sans-serif for readability

---

## Font Families

### Display / Headline Font
**Cormorant Garamond**  
Source: Google Fonts  
URL: `https://fonts.google.com/specimen/Cormorant+Garamond`

Weights to load: 300, 400, 500, 600  
Style: Serif, classical, elegant — used by luxury fashion and property brands  
Why: Gives warmth and sophistication without feeling old-fashioned. Reads beautifully at large sizes.

### Body / UI Font
**Inter**  
Source: Google Fonts  
URL: `https://fonts.google.com/specimen/Inter`

Weights to load: 400, 500, 600  
Style: Modern geometric sans-serif — highly legible at all sizes  
Why: The industry standard for clean, readable UI text. Pairs perfectly with serif display fonts.

---

## Type Scale

| Role | Font | Weight | Size (Desktop) | Size (Mobile) | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|
| **Hero Display** | Cormorant Garamond | 300 | 72px | 44px | 1.1 | -0.02em |
| **Section Heading** | Cormorant Garamond | 500 | 48px | 32px | 1.2 | -0.01em |
| **Sub-Heading** | Cormorant Garamond | 400 | 36px | 26px | 1.3 | 0 |
| **Card Title** | Inter | 600 | 20px | 18px | 1.3 | 0 |
| **Eyebrow Label** | Inter | 500 | 12px | 11px | 1.5 | 0.12em |
| **Body Copy** | Inter | 400 | 16px | 15px | 1.75 | 0 |
| **Body Large** | Inter | 400 | 18px | 16px | 1.7 | 0 |
| **Caption / Meta** | Inter | 400 | 13px | 12px | 1.5 | 0 |
| **CTA / Button** | Inter | 600 | 14px | 13px | 1 | 0.06em |
| **Price Tag** | Inter | 700 | 22px | 20px | 1.2 | 0 |
| **Navigation** | Inter | 500 | 14px | — | 1 | 0.04em |
| **Footer Links** | Inter | 400 | 14px | 13px | 1.6 | 0 |
| **Legal / Fine Print** | Inter | 400 | 12px | 11px | 1.6 | 0 |

---

## Usage Rules

### Cormorant Garamond
- Use for: Hero headline, section headings, property names, pull quotes, testimonial text
- Do NOT use for: Navigation, form labels, buttons, body copy, captions, specs
- Minimum size: 28px (below this, use Inter)
- Transforms: Title case or sentence case — never all caps at display sizes

### Inter
- Use for: All UI elements, body copy, navigation, buttons, labels, forms, specs, prices
- Eyebrow labels: All caps, Inter 500, 12px, 0.12em letter-spacing, Sand Gold color
- Buttons: All caps, Inter 600, 14px, 0.06em letter-spacing

---

## HTML/CSS Reference

```css
/* Google Fonts Import */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@400;500;600&display=swap');

/* CSS Variables */
:root {
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
}

/* Hero */
.hero-headline {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(44px, 7vw, 72px);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

/* Section Heading */
.section-heading {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.2;
  letter-spacing: -0.01em;
}

/* Eyebrow Label */
.eyebrow {
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #C8A96E;
}

/* Body Copy */
.body-copy {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 16px;
  line-height: 1.75;
  color: #3D3D3D;
}

/* Button */
.btn-primary {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
```

---

## Tailwind Config Extension

```js
// tailwind.config.js
fontFamily: {
  display: ['Cormorant Garamond', 'Georgia', 'serif'],
  body: ['Inter', 'system-ui', 'sans-serif'],
},
fontSize: {
  'hero': ['clamp(44px, 7vw, 72px)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
  'section': ['clamp(32px, 4vw, 48px)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
  'eyebrow': ['12px', { lineHeight: '1.5', letterSpacing: '0.12em' }],
},
```

---

## Next.js Font Optimization

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

---

*Typography System v1.0 — Freedom Playa — May 2025*
