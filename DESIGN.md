---
name: Vibe Studio 20
description: Calm boutique Reformer Pilates studio in Stahnsdorf, cream, deep old-rose and champagne gold.
colors:
  cream: "#f8f2ed"
  blush: "#f2e5df"
  card-paper: "#fbf7f3"
  rose: "#8f585e"
  rose-deep: "#6f3f46"
  rose-ink: "#5a3238"
  ink: "#3b2a2d"
  muted: "#6c5457"
  gold: "#b08a5a"
  gold-soft: "#d9c1a0"
  gold-light: "#ead2a8"
typography:
  display:
    fontFamily: "Tenor Sans, Optima, Candara, sans-serif"
    fontSize: "clamp(2.5rem, 3.6vw + 0.8rem, 4rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Tenor Sans, Optima, Candara, sans-serif"
    fontSize: "clamp(2rem, 2.6vw + 0.9rem, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "Tenor Sans, Optima, Candara, sans-serif"
    fontSize: "clamp(1.35rem, 0.8vw + 1.1rem, 1.7rem)"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.4vw + 0.98rem, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  card: "22px"
  pill: "999px"
  arch: "999px 999px 22px 22px"
spacing:
  gap: "20px"
  gutter: "clamp(20px, 5vw, 64px)"
  section: "clamp(80px, 11vw, 150px)"
components:
  button-primary:
    backgroundColor: "{colors.rose-deep}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    height: "54px"
    padding: "0 1.6em"
  button-primary-hover:
    backgroundColor: "{colors.rose-ink}"
  button-ghost:
    textColor: "{colors.rose-deep}"
    rounded: "{rounded.pill}"
    height: "54px"
  button-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.rose-deep}"
    rounded: "{rounded.pill}"
    height: "54px"
  offer-featured:
    backgroundColor: "{colors.rose-deep}"
    textColor: "{colors.cream}"
    rounded: "{rounded.card}"
  offer:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  price-card:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.rose-deep}"
    rounded: "{rounded.card}"
---

# Design System: Vibe Studio 20

## Overview

**Creative North Star: "The Warm Studio Arch"**

A calm, classic boutique-studio system taken straight from the client's own room: light cream walls, round backlit arches, an old-rose and gold logo. Pages are airy and generous, with large readable text for an audience that includes older adults. Nothing is hidden behind interactions: offers, prices, times and contact are plain and immediate.

Expression lives in three places only: the graceful Tenor Sans headings, arch-topped photo frames with a fine inset gold hairline, and one deep old-rose band that closes the page. Everything else stays quiet.

**Key Characteristics:**
- Light cream ground, deep old-rose for emphasis, champagne gold only as hairlines and logo.
- Arch-topped image frames, pill buttons, 22px soft cards.
- Large body text (17 to 19px) and tap targets of at least 52px.
- One authored motion: arches open upward as they enter the view.

## Colors

A warm, restrained palette pinned by the client: cream base, the logo's old-rose, champagne gold accents.

### Primary
- **Deep Old-Rose** (rose-deep): headings, primary buttons, the featured offer and the closing contact band.
- **Old-Rose Ink** (rose-ink): hover state of primary buttons and the footer.
- **Logo Rose** (rose): secondary accent text such as the about lead and icons.

### Secondary
- **Champagne Gold** (gold): hairlines, dots, ghost button borders, focus details. Never a text color on cream.
- **Soft Gold** (gold-soft): dividers, FAQ rules, arch hairlines.
- **Light Gold** (gold-light): meta text and links on deep old-rose only.

### Neutral
- **Studio Cream** (cream): page background.
- **Blush** (blush): price cards, address panel, image placeholders.
- **Card Paper** (card-paper): bordered offer and hours cards.
- **Plum Ink** (ink): body text.
- **Muted Plum** (muted): secondary text, kept at 1.05rem or larger.

### Named Rules
**The Gold Is Thread Rule.** Gold appears as lines, dots and the logo, never as a filled surface or as small text on cream.

**The One Deep Band Rule.** A page carries at most one full-width deep old-rose band, and it closes the page with the contact actions.

## Typography

**Display Font:** Tenor Sans (with Optima, Candara)
**Body Font:** Figtree (with Segoe UI, system-ui)

**Character:** A graceful, slightly contrasted sans echoing the logo's lettering, paired with a warm, very legible workhorse sans for everything people actually read.

### Hierarchy
- **Display** (400, clamp up to 4rem, 1.06): the single H1, two lines maximum.
- **Headline** (400, clamp up to 3.25rem, 1.1): section headings, sentence case, balanced wrapping.
- **Title** (400, clamp up to 1.7rem, 1.2): offer names, sub-headings; prices use Tenor Sans at 2.2 to 5.6rem with tabular numerals.
- **Body** (400, 17 to 19px, 1.65): paragraphs up to about 58ch.
- **Label** (600, 1rem): buttons, day names, card names.

### Named Rules
**The No Kicker Rule.** Headings stand alone. No small uppercase labels above them.

## Layout

Single column of sections in a 1240px container with fluid gutters (20 to 64px) and section spacing of 80 to 150px. Image and text pairs use two-column grids (about 1:1.1) above 900px and stack below, with the image first in the hero. Offers: one full-width featured card, then two equal cards, then the 7er-Karten as a separate band under a gold rule. Below 760px a fixed contact dock (Anrufen, WhatsApp schreiben) slides in after the hero buttons scroll away.

## Elevation & Depth

Mostly flat with tonal layering (cream, card paper, blush). One soft, tinted shadow marks the primary action and the featured offer.

### Shadow Vocabulary
- **Rose lift** (`box-shadow: 0 18px 50px -24px rgb(111 63 70 / 0.35)`): primary buttons and the featured offer only.

## Shapes

Soft curves throughout: arch tops (full round top, 22px bottom corners) on the hero and about photos, with a 1px light-gold hairline inset 12px inside the frame; 22px radius for all cards and panels; full pills for every button and the mobile dock.

## Components

### Buttons
- **Shape:** full pill, 54px high (44px compact in the nav).
- **Primary:** deep old-rose with cream text and the rose lift; hover darkens to old-rose ink; press scales to 0.98.
- **Ghost:** gold border, deep old-rose text; hover fills with blush.
- **Light:** cream fill on the deep band.
- Labels are fixed per intent: "WhatsApp schreiben", "Anrufen", "E-Mail schreiben".

### Cards / Containers
- **Corner Style:** 22px.
- **Background:** card paper with a 28% gold border, or blush without border; the featured offer is deep old-rose.
- **Internal Padding:** 28 to 48px fluid.

### Navigation
Sticky solid cream bar, 88px (72px mobile), gold logo left at 68px (56px mobile) height, text links with a gold underline that grows from the left on hover, primary WhatsApp button right. Links hide below 1080px; the nav button hides below 760px in favor of the dock.

### Accordion (FAQ)
Native details elements separated by soft-gold rules, 600 weight questions, gold caret that rotates on open.

## Do's and Don'ts

### Do:
- **Do** keep body and note text at 1.05rem or larger and contrast at 4.5:1 or better.
- **Do** frame people and studio photos in the arch shape with the inset gold hairline.
- **Do** state prices, durations and times as plain text, never behind an interaction.
- **Do** respect reduced motion: arches and text appear instantly.

### Don't:
- **Don't** use gold as text or fill on cream.
- **Don't** style non-interactive tags as outlined pills; they read as buttons.
- **Don't** add eyebrow labels, gradient text or decorative glass.
- **Don't** use en or em dashes in copy; write "8 bis 14 Uhr".
