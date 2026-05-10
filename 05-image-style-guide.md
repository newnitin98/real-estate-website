# Freedom Playa — Image Style Guide

**Brand:** Freedom Playa  
**Purpose:** Define the visual photography and image treatment standards for the demo website

---

## Overall Aesthetic

**Keywords:** Sun-drenched, architectural, aspirational, natural, warm  
**Mood:** A luxury travel editorial crossed with a premium real estate portfolio  
**NOT:** Dark moody filters, oversaturated Instagram edits, stock photo clichés, staged poses

---

## Image Categories

### 1. Hero / Full-Viewport Images

**Purpose:** First impression, emotional impact, brand statement

**Subject:** 
- Aerial drone shot of beachfront villa with private pool overlooking turquoise Caribbean
- Or: Wide-angle terrace/rooftop at golden hour with ocean horizon in background
- Or: Cenote or lush jungle canopy from above with a property visible

**Treatment:**
- Bright, natural light — golden hour preferred
- No heavy filters or toning
- Slight warm boost (+5–8 warmth in Lightroom terms)
- High enough resolution to display at 1920px+ without pixelation
- Subtle white/cream gradient overlay on lower 40% for text legibility

**Aspect Ratio:** 16:9 or 21:9 (cinematic widescreen)  
**Format:** WebP, compressed to under 400KB for hero

**Demo Sources (Unsplash/Pexels search terms):**
- `aerial villa pool caribbean`
- `luxury villa playa del carmen`
- `beachfront terrace mexico sunset`
- `tulum villa aerial`

---

### 2. Property Card Images

**Purpose:** Show the property in its best light, drive inquiries

**Subject:**
- Clean architectural exterior shots — pool, facade, terrace
- Bright interior shots — open-plan living rooms, master bedrooms with natural light
- Details — kitchen islands, outdoor shower, lounge areas

**Treatment:**
- Wide-angle lens feel — show scale
- Natural light flooding through — no artificial "staged" lighting
- Neutral, uncluttered spaces
- Slight warmth, no cool/blue toning
- No people in property images

**Aspect Ratio:** 4:3 (card landscape)  
**Format:** WebP  
**Minimum display size:** 800×600px

**Demo Sources:**
- `luxury condo interior mexico`
- `tulum villa pool`
- `modern villa playa del carmen interior`
- `penthouse beachfront caribbean`

---

### 3. Lifestyle / Destination Images

**Purpose:** Emotional connection, selling the dream, not just the property

**Subject:**
- Couple on a terrace with cocktails at sunset (faces secondary — mood primary)
- Morning yoga on a rooftop overlooking jungle canopy
- Swimming in a cenote — turquoise water, light rays
- Walking on white sand beach, barefoot
- Coffee on a shaded villa terrace with jungle view
- Aerial of Tulum ruins with ocean behind

**Treatment:**
- Candid-editorial feel — not stiff or posed
- Natural, organic — people look comfortable, not performative
- Warm tones, dappled light, lush greens
- International-looking subjects — avoids narrowing the audience

**Aspect Ratio:** 3:2 portrait panels or 16:9 widescreen  
**Format:** WebP

**Demo Sources:**
- `riviera maya lifestyle luxury`
- `tulum cenote turquoise`
- `playa del carmen beach couple`
- `mexico villa lifestyle`
- `tulum ruins aerial sunrise`

---

### 4. About / Team Images

**Purpose:** Humanize the brand, build trust

**Subject:**
- Professional but warm — person reviewing property documents in a bright office or villa
- Handshake in natural light setting (not corporate boardroom)
- Local context — palm trees, ocean light

**Treatment:**
- Bright and warm
- Shallow depth of field — subject sharp, background softly blurred
- Authentic — not overly polished corporate headshot

**Aspect Ratio:** 1:1 (avatar/headshot), 4:5 or 3:2 for editorial panels  
**Note:** Use placeholder avatar illustrations for demo if real team photos are unavailable

---

### 5. Location / Destination Cards

**Purpose:** Help users visualize each area

**Subject:**
- Playa del Carmen: 5th Avenue pedestrian street, La Quinta boutiques, beach clubs
- Tulum: Archaeological zone, jungle roads, cenote openings, boho market
- Riviera Maya: Aerial of the coastline, mangroves meeting sea, coral reef from above

**Treatment:**
- Vivid but natural — turquoise water should look real, not Photoshopped
- Warm afternoon or golden hour light
- No text overlays in the original image (handled by the UI)

**Aspect Ratio:** 16:9 or 3:2  
**Format:** WebP

---

## Color Treatment Standards

| Adjustment | Value |
|---|---|
| Warmth | +5 to +8 |
| Saturation | +0 to +5 (never oversaturated) |
| Highlights | -10 (prevent blown skies) |
| Shadows | +5 (retain detail in dark areas) |
| Whites | +5 |
| Sharpness | Standard |
| Grain | None |
| Vignette | Very subtle, if any |

---

## What to Avoid

- ❌ Dark, moody, desaturated filters
- ❌ Heavy Instagram presets
- ❌ Very blue/cool toning
- ❌ Obvious stock photo scenes (cheesy smiling couple in blazers)
- ❌ Cluttered or messy interiors
- ❌ Low-resolution or pixelated images
- ❌ Photos with visible brand watermarks
- ❌ Before/after renovation images
- ❌ Empty construction sites

---

## Demo Image Sources

### Free (High Quality)
- **Unsplash:** unsplash.com — search terms above
- **Pexels:** pexels.com — best for lifestyle/travel
- **Pixabay:** pixabay.com — supplementary

### Attribution
For demo use only, attribution should appear in the footer or on an `/attributions` page:
```
Demo photography courtesy of Unsplash and Pexels contributors.
All images will be replaced with licensed or proprietary photography before launch.
```

### For Launch (Licensed)
- **Shutterstock:** High-quality Mexico/Riviera Maya real estate collections
- **Getty Images:** Editorial and lifestyle
- **Client-provided:** Property photography from actual listings

---

## Technical Specifications

| Property | Specification |
|---|---|
| Primary format | WebP (with JPEG fallback) |
| Hero image | Max 400KB, min 1920×1080px |
| Card images | Max 150KB, min 800×600px |
| Lifestyle panels | Max 250KB, min 1200×800px |
| Avatar/headshot | Max 80KB, min 400×400px |
| Lazy loading | All images below fold |
| Hero preload | `<link rel="preload">` in `<head>` |
| Next.js | Use `next/image` with `priority` on hero |
| Alt text | Descriptive, keyword-aware, never empty |

---

*Image Style Guide v1.0 — Freedom Playa — May 2025*
