---
name: "Svarnam — Royal Heritage & Contemporary Luxury"
description: "Editorial fine-jewellery design system for Svarnam, uniting Indian heritage craftsmanship with contemporary luxury e-commerce."
---

## Overview

Svarnam is a conceptual Indian fine jewellery house positioned at the intersection of **Royal Heritage** and **Contemporary Luxury**. The interface feels like a quiet, sun-drenched flagship salon and an international fashion editorial—balancing emotional storytelling with effortless product discovery.

The visual language relies on generous negative space, crisp editorial serif headlines, refined sans-serif functional UI, and a disciplined light-first palette where **Deep Heritage Green** anchors authority and **Antique Gold** acts strictly as a precious accent.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** keep 55%+ of the canvas in Pure White and Warm Ivory for an airy, museum-like presentation.
- **Do** use Antique Gold sparingly for fine hairline dividers, selected highlights, subtle icon accents, and editorial rules.
- **Do** pair large 4:5 editorial campaign photography with structured 4:5 or 1:1 product cards.
- **Do** label all fictional heritage dates, store details, certifications, and testimonials clearly as illustrative concept content.
- **Don't** use generic Shopify-style card grids, excessive rounded corners, or heavy drop shadows.
- **Don't** apply gold gradients or make every button or background gold.
- **Don't** add overdecorated Indian motifs, ornamental borders, or dense walls of text.
- **Don't** use `backdrop-blur` glassmorphism or aggressive promotional popups.

## Colors

The colour system distributes visual weight across **55% White & Warm Ivory**, **20% Deep Heritage Green**, **15% Neutral & Charcoal**, **7% Antique Gold**, and **3% Supporting Accents**. Deep Heritage Green (`#142A26`) serves as the primary brand anchor for key CTAs and high-contrast editorial bands, while Antique Gold (`#B3945B`) is reserved for fine borders, dividers, and restrained highlights.

```yaml
colors:
  deep-heritage-green: "#142A26"
  antique-gold: "#B3945B"
  warm-ivory: "#F4EFE4"
  charcoal: "#302B25"
  pure-white: "#FFFFFF"
  muted-sage: "#A5AA98"
  champagne-beige: "#D8C8AA"
  soft-taupe: "#B5A99A"
  warm-grey: "#89847B"
  deep-brown: "#49382E"
  success: "#52765C"
  error: "#A7443D"
  warning: "#AD8445"
  info: "#526B83"
  light:
    primary: "#142A26"
    on-primary: "#FFFFFF"
    primary-container: "#1F3430"
    on-primary-container: "#F4EFE4"
    secondary: "#F4EFE4"
    on-secondary: "#302B25"
    surface: "#FFFFFF"
    on-surface: "#302B25"
    surface-container-low: "#F4EFE4"
    surface-container: "#EDE6D8"
    surface-container-high: "#D8C8AA"
    on-surface-variant: "#5C564F"
    outline: "#89847B"
    outline-variant: "#D8C8AA"
```

## Typography

A dual-family editorial pairing: **Cormorant Garamond** delivers classical grace and proportion for emotional display headlines and collection titles, while **Manrope** provides crisp legibility for navigation, product metadata, filters, and commerce controls. Navigation labels and editorial eyebrows use restrained uppercase tracking.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 78px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 62px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 46px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop designs target a **1440px** primary viewport with a **1320px** max-width content container, **48px–80px** side margins, a **12-column grid** with **24px** gutters, and **80px–120px** vertical section rhythm. Mobile viewports (**390px–430px**) use **20px** side margins and **48px–72px** vertical section spacing. Photography follows strict **4:5** editorial/product and **16:9** campaign aspect ratios.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 80px
  section-lg: 112px
  page-margin: 20px
  page-margin-desktop: 64px
```

## Elevation & Depth

Hierarchy is expressed through **tonal surface shifts** (Pure White `#FFFFFF` alternating with Warm Ivory `#F4EFE4` and Deep Heritage Green `#142A26` editorial bands) and **crisp 1px hairline borders** in Champagne Beige (`#D8C8AA`) or Antique Gold (`#B3945B`). Drop shadows are avoided in favour of flat architectural precision and generous whitespace.

## Shapes

Architectural, restrained corner geometry reinforces the timeless jewellery-house character. Cards, editorial imagery, and buttons use sharp or barely softened corners (`0px` to `4px`), avoiding pill-heavy or overly rounded generic e-commerce cards.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, deliberate, and restrained. Interactive hover states and image zooms transition smoothly over `250ms–350ms`, while editorial section reveals glide in over `600ms–800ms`. All motion respects `prefers-reduced-motion` and animates only `transform`, `opacity`, and `color`.

```yaml
motion:
  micro:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  hover:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  section-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  editorial:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, dignified, authoritative, and culturally grounded. Speak with quiet confidence rather than hyperbolic luxury clichés ("Elevate", "Reimagine", "Luxury Redefined").
- **Capitalisation:** Title Case for primary display headlines and navigation links; uppercase with wide tracking (`label-md` / `label-lg`) for category eyebrows and subtle metadata; Sentence case for editorial descriptions.
- **Terminology:** Use *Jewellery*, *Atelier*, *Artisan*, *Karatage* (14KT / 18KT / 22KT), and *Concept Placeholder* consistently.
- **Conceptual transparency:** Fictional founding years, heritage timelines, showroom locations, and customer stories are explicitly marked as *Illustrative Concept Content* rather than verified business claims.
