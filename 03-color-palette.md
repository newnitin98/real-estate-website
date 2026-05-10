# Freedom Playa — Color Palette

**Brand:** Freedom Playa  
**Design Direction:** Beach luxury, warm neutrals, ocean depth — no dark-heavy layouts

---

## Primary Palette

| Name | Hex | RGB | Usage |
|---|---|---|---|
| **Primary White** | `#FAFAF8` | rgb(250, 250, 248) | Page background, card backgrounds |
| **Ocean Blue** | `#2B6CB0` | rgb(43, 108, 176) | Primary CTAs, nav active, links, form section bg |
| **Deep Teal** | `#1A4A6B` | rgb(26, 74, 107) | Footer background, headings on light sections |
| **Sand Gold** | `#C8A96E` | rgb(200, 169, 110) | Luxury accents, dividers, bullet icons, hover states |
| **Warm Cream** | `#F5EFE6` | rgb(245, 239, 230) | Alternating section backgrounds, form inputs |
| **Soft Charcoal** | `#3D3D3D` | rgb(61, 61, 61) | Body text, paragraph copy |
| **Ghost Grey** | `#E8E4DF` | rgb(232, 228, 223) | Borders, card edges, input borders |

---

## Extended / Utility Palette

| Name | Hex | Usage |
|---|---|---|
| **WhatsApp Green** | `#25D366` | WhatsApp CTA buttons only |
| **White Pure** | `#FFFFFF` | Text on Ocean Blue / Deep Teal sections |
| **White 70%** | `rgba(255,255,255,0.70)` | Supporting text on dark sections |
| **White 15%** | `rgba(255,255,255,0.15)` | Hero overlay gradient |
| **Sand Gold Light** | `#E8D5A3` | Hover state for gold elements |
| **Ocean Blue Light** | `#EBF4FF` | Tag backgrounds, subtle highlights |
| **Teal 90%** | `rgba(26,74,107,0.90)` | Footer with slight transparency over image |

---

## Color Roles

### Backgrounds
```
Page default:          #FAFAF8  (Primary White)
Section alternate:     #F5EFE6  (Warm Cream)
CTA section:           #2B6CB0  (Ocean Blue)
Footer:                #1A4A6B  (Deep Teal)
Cards:                 #FFFFFF  (White Pure)
```

### Text
```
Headings (on white/cream):    #1A4A6B  (Deep Teal)
Body copy:                    #3D3D3D  (Soft Charcoal)
Eyebrow labels:               #C8A96E  (Sand Gold)
Text on Ocean Blue:           #FFFFFF  (White Pure)
Text on Deep Teal:            #FFFFFF  (White Pure)
Muted text on dark:           rgba(255,255,255,0.70)
```

### Interactive Elements
```
Primary button bg:            #2B6CB0  (Ocean Blue)
Primary button text:          #FFFFFF
Primary button hover:         #1A4A6B  (Deep Teal)
Secondary button border:      #2B6CB0
Secondary button text:        #2B6CB0
Secondary button hover bg:    #EBF4FF
WhatsApp button:              #25D366
WhatsApp button text:         #FFFFFF
Gold accent hover:            #E8D5A3
```

### Borders and Dividers
```
Card border:           #E8E4DF  (Ghost Grey)
Section divider:       #C8A96E  (Sand Gold, 1px)
Input border:          #E8E4DF
Input focus border:    #2B6CB0  (Ocean Blue)
```

---

## Gradient Reference

```css
/* Hero overlay — bottom fade to white */
background: linear-gradient(to top, rgba(250,250,248,0.85) 0%, transparent 60%);

/* Section transition — cream to white */
background: linear-gradient(180deg, #F5EFE6 0%, #FAFAF8 100%);

/* Gold accent line */
border-bottom: 2px solid #C8A96E;

/* Deep card shadow */
box-shadow: 0 4px 24px rgba(26, 74, 107, 0.08);
```

---

## Accessibility

| Combination | Contrast Ratio | WCAG AA |
|---|---|---|
| Soft Charcoal on Primary White | 9.2:1 | ✅ Pass |
| Deep Teal on Primary White | 10.1:1 | ✅ Pass |
| White on Ocean Blue | 5.4:1 | ✅ Pass |
| White on Deep Teal | 9.8:1 | ✅ Pass |
| Sand Gold on White | 2.9:1 | ⚠️ Decorative only — never use for body text |

**Rule:** Sand Gold is a design accent only. Never use it for paragraph text or essential UI labels. Reserve it for icons, dividers, eyebrow labels (large, uppercase), and decorative bullets.

---

## CSS Custom Properties (Tailwind Config)

```js
// tailwind.config.js — colors extension
colors: {
  'fp-white':   '#FAFAF8',
  'fp-blue':    '#2B6CB0',
  'fp-teal':    '#1A4A6B',
  'fp-gold':    '#C8A96E',
  'fp-cream':   '#F5EFE6',
  'fp-charcoal':'#3D3D3D',
  'fp-ghost':   '#E8E4DF',
  'fp-whatsapp':'#25D366',
}
```

---

*Color Palette v1.0 — Freedom Playa — May 2025*
