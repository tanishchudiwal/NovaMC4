---
name: Kailas Impex
description: NOVA MC4 solar connectors, one real product shown large on pale sky with indigo panels
colors:
  indigo: "#2c1473"
  indigo-deep: "#1d0b54"
  sky: "#c3d1f8"
  alert: "#ffd3cb"
  ink: "#140a38"
  mist: "#eef2fe"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.8rem, 7.4vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display-devanagari:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.6rem, 6.8vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0"
  figure:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline-devanagari:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title-devanagari:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0"
  phone-number:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  value:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.3
  button:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.2
  lead:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.55
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.55
  caption:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  field: "1.25rem"
  choice: "1.75rem"
  pill: "2rem"
  panel: "clamp(1.75rem, 4vw, 3rem)"
spacing:
  pad: "clamp(1.125rem, 4vw, 4rem)"
  gap-y: "clamp(4.5rem, 10vw, 8.5rem)"
  column-gap: "6rem"
components:
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.indigo}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 2rem"
    height: "3.75rem"
  button-white-hover:
    backgroundColor: "{colors.sky}"
  button-solid:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 2rem"
    height: "3.75rem"
  button-solid-hover:
    backgroundColor: "{colors.indigo-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 2rem"
    height: "3.75rem"
  button-outline-hover:
    backgroundColor: "{colors.indigo-deep}"
  choice:
    backgroundColor: "{colors.indigo-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.choice}"
    padding: "0.25rem 0.5rem"
    height: "3.5rem"
  choice-selected:
    backgroundColor: "{colors.white}"
    textColor: "{colors.indigo}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 1.25rem"
    height: "3.75rem"
  language-current:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.white}"
    size: "2.75rem"
  warning:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.indigo}"
    rounded: "{rounded.field}"
    padding: "1rem 1.25rem"
---

# Design System: Kailas Impex

## Overview

**Creative North Star: "The Flagship Connector"**

One small black connector is treated like a flagship product. It is cut out of the owner's real photograph, shown very large, and lit against pale sky. Everything around it is quiet: one typeface, one indigo, and large flat panels.

Indigo works in two ways. It is the ink for headings, values and callout lines, and it is the fill for whole panels that carry the actions. Pages alternate full-width sections of mist, white, sky and indigo. Facts sit in ruled lists on the section background, without cards around them.

Motion belongs to the product. In the assembly story the parts slide together along the cable and the halves click shut, because that explains how it works. Outside that, controls have only small press and colour responses.

**Key Characteristics:**
- Real product photography at large scale, with fine indigo callouts
- Indigo as ink and as whole panels, on sky, mist and white
- Poppins for Latin and Devanagari alike
- Full-width panels with large rounded top corners
- Pill buttons and generous touch heights
- Flat interface; only the product casts a shadow

## Colors

A cool, nearly single-hue palette: deep NOVA indigo against tints of sky, with the product supplying the contrast.

### Primary
- **NOVA Indigo** (#2c1473): the brand colour. Headings, values, callouts, the logo, solid buttons, and full panels such as the opening sheet, phone action bar and enquiry section.
- **Deep Indigo** (#1d0b54): unselected choices on an indigo panel, and hover for solid and outline buttons.

### Secondary
- **Flyer Sky** (#c3d1f8): the top of the opening gradient, the down conductor section, the warning box, hairlines on white, and hover for white buttons.

### Tertiary
- **Pale Alert** (#ffd3cb): form error text and the ring around an invalid field, on indigo only.

### Neutral
- **Mist** (#eef2fe): the page background and the light end of both gradients.
- **White** (#ffffff): the specification panel, text on indigo, the main button on indigo, selected choices and form fields.
- **Indigo Ink** (#140a38): body text on light surfaces and text typed into fields.

Gradients are vertical and used twice: sky into mist at the opening (mist reached at 80%), and mist into sky at the footer. On sky surfaces, hairlines are NOVA Indigo at 22 to 25% opacity.

### Named Rules
**The Seal Ring Rule.** Red belongs only to the seal ring in the product photograph. It is never an interface colour. Form errors use Pale Alert.

**The Two Surfaces Rule.** On indigo, the main button is white. On sky, mist or white, it is solid indigo.

**The Emblem Rule.** Gold stays inside the Kailas Impex emblem. It is not an accent colour.

## Typography

**Display Font:** Poppins (with sans-serif)
**Body Font:** Poppins (with sans-serif)

**Character:** One geometric family covers English, Hindi and Marathi, so all three carry the same voice. Only weights 500, 600 and 700 are loaded; body text starts at 500.

### Hierarchy
Exact sizes are in the frontmatter.

- **Display** (700): the page headline. Devanagari uses a slightly smaller size.
- **Figure** (700): voltage names such as "1000 V DC". These stay in Latin characters in every language.
- **Headline** (700): section headings.
- **Title** (600): assembly steps and the lab results heading.
- **Phone number** (700, tabular figures): contact numbers, split five and five.
- **Value** (600): the answer in a specification row, in NOVA Indigo under a body-size name.
- **Lead** (500): introductory and step text, at most 34rem wide. Opening and step text grow to 1.25rem on desktop.
- **Body** (500): general text, at most 36rem wide where it runs as a paragraph.
- **Label** (600): form labels, choices and quiet links. Callouts use this weight too, at 1.25rem on desktop.
- **Caption** (500): the photo credit.

Headings wrap in balanced lines; paragraphs avoid stray last words.

### Named Rules
**The Devanagari Room Rule.** Headings in Hindi and Marathi have no negative tracking and a 1.25 line height, so the marks above the headline are not squeezed. Tight tracking is for Latin letters and numerals only.

**The One Family Rule.** Use Poppins for every script and role. Make hierarchy with size and weight.

## Layout

Phone first. Sections run the full width, with a fluid side margin (`pad`) and a generous vertical gap (`gap-y`). Content is one column on a phone.

- **From 40rem:** the form becomes two columns and the three product choices sit in a row.
- **From 60rem:** sections split into two unequal columns with a 6rem gap. Pictures and the main specifications take the wider side (1.25fr to 1fr). Where text introduces a list or form, the right side is wider (1fr to 1.15fr). The phone action bar disappears.
- **Up to 22.5rem:** the header logo, company name and callouts shrink.

The opening screen fills the visible height: heading at top left, product in the remaining space, indigo sheet at the bottom. The sheet stacks on a phone and becomes one row on desktop.

The connector is sized from its container, so it stays large on both tall and short screens. It lies at 50 degrees by default, 30 degrees when the space is wide and short, and 14 degrees in the desktop opening.

Layouts must hold in all three languages. Buttons may wrap, and long addresses and report numbers may break.

## Elevation & Depth

The interface is flat. Depth comes from changes of surface colour and from rounded panels that sit over the section before them. Cards, buttons, fields and the sticky bar have no drop shadow.

### Shadow Vocabulary
- **Product shadow** (`filter: drop-shadow(-0.6rem 0.7rem 0.7rem rgb(44 20 115 / 0.3))`): one indigo-tinted shadow over the whole connector, so neither half shades the other when they join.

### Named Rules
**The Product Shadow Rule.** Only the product casts a shadow.

## Shapes

Large soft shapes contrast with fine straight lines.

- **Panels** round only their top corners (28px to 48px, fluid), like a sheet pulled up over the previous section. On phones the enquiry panel has a straight top because it continues from the indigo action bar.
- **Photographs** that fill a frame round all four corners with the panel radius. Product cut-outs have no frame.
- **Buttons and choices** are full pills. **Fields and the warning box** use a smaller soft corner (20px).
- **Lines** are 1.5px, for both hairlines and callouts.
- **Icons** are simple outlines on a 24-unit grid, shown at 1.375rem with a 2-unit stroke and rounded joins. Ticks use 2.5. They accompany words and take the text colour.

## Components

### Buttons
Large, plain and easy to hit.

- **Shape:** full pill, at least 3.75rem tall; 3.25rem in the phone action bar.
- **White:** the main action on indigo. Hover turns sky.
- **Solid:** the main action on light surfaces. Hover turns deep indigo.
- **Outline:** a secondary action on indigo, with a 2px inset white line. Hover fills with deep indigo.
- **Press:** shrinks to 97% over 0.16s. Hover colour changes also take 0.16s and apply only where hover exists.
- **Quiet links:** Call and Find us use an outline icon and a 600-weight label without a fill, beside the main button.

### Focus
A 3px outline with a 3px offset, in a colour that stands out from the surface behind the control. Choices and fields on indigo use white.

### Choices
Pill-shaped radio buttons with the native input kept over the full shape. Unselected choices are deep indigo with white text; the selected one is white with indigo text.

### Fields
- **Style:** borderless white boxes on indigo, 3.75rem tall, with a visible label above and any hint below.
- **Error:** a 3px Pale Alert ring separated by a 3px indigo gap, with a written correction below in Pale Alert. Focus moves to the first field that needs attention.

### Navigation
- **Header:** NOVA logo and company name at left, three language links at right. The current language is a filled indigo circle (2.75rem).
- **Phone action bar:** Call, Find us and a white Enquire pill, fixed to the bottom while product sections scroll. It ends at the enquiry form.

### Specification List
Each row has a hairline above, a body-size name, and a larger indigo value below. There is no table grid or card. Hairlines are sky on white and translucent indigo on sky.

### Warning
A sky box on mist with indigo 600-weight text. It relies on words and contrast, not an alarm colour.

### Connector
The opening picture. Two halves from the owner's product photo share one rotated axis and stay still.

- **Callouts:** a slanted 1.5px indigo line runs from the part to an underlined label. Labels remain horizontal and sit outside the rotated product.
- **Older browsers:** without container units or cos()/sin(), the picture is sized from the screen and the callouts are hidden.

### Exploded view
The assembly story. Cut-outs of each part from the owner's photos (`assets/photos/raw`, sorted in `assets/photos/sorted`), placed in real millimetres along one cable: cap nut, claw, rubber (cable seal), pin, body. Order from the cable end follows the Compass Marine MC4 guide.

- **Sequence:** parts spread with names; pin pushed into the body, so the cable and everything on it moves along; rubber, claw and cap slide home one after another; the assembled other half arrives and the halves join. A tap stepper drives it, with nothing pinned and no scroll tricks: four numbered circles (filled up to the current step, which also gets a sky ring), the step text in a box as tall as the longest step, Back and a solid "Next step" pill, and the warning below. Tapping the picture also advances. The last step's button reads "See it again" and loops to step 1. The camera zooms to frame each step. On phones the whole section fits one screen. Without the script, all four steps show as a plain list. Chosen over sticky scroll storytelling, which failed on a real phone; research favours steppers for discrete steps and linear navigation for low-literacy users.
- **Motion:** parts and camera travel for 0.9s with a soft stop (`cubic-bezier(0.16, 1, 0.3, 1)`). The join is faster at 0.6s (`cubic-bezier(0.6, 0, 0.2, 1)`). Exception: the zoom into step 3 eases in and out over 1.2s (`cubic-bezier(0.65, 0, 0.35, 1)`), so the camera keeps pace with the staggered rubber, claw and cap instead of cropping them. Step text: the old step fades out in place in 0.15s, then the new one fades and rises in.
- **Images:** each part is stored no larger than its largest on-screen size, loads lazily at low priority, and keeps a provenance file.
- **Real photos only:** every part is a plain cut-out of a real photo. Re-projected and AI-refined side views were tried and rejected. The claw and rubber photos are slightly angled. The rubber is brightened to the real red measured in the white-paper photos.
- **Reduced motion:** every state still appears, without travel.

### Logos
NOVA is drawn in one colour that follows the text. It appears small in the header and spans the footer with its "Electrical Products" line. The gold Kailas Impex emblem sits with the postal address.

## Do's and Don'ts

### Do:
- **Do** show the connector only with cut-outs from the owner's own photos.
- **Do** keep the cable photo's credit beside it, including the note that it is representative, the author, the licence and the changes made.
- **Do** keep the cable photo in its indigo duotone while it is in use.
- **Do** set Hindi and Marathi headings with no negative tracking and a 1.25 line height.
- **Do** check every layout in English, Hindi and Marathi.
- **Do** use white buttons on indigo and solid indigo buttons on light surfaces.
- **Do** keep every state of the assembly story available with reduced motion.

### Don't:
- **Don't** ever use the flyer's connector picture.
- **Don't** use red anywhere except the seal ring. Pale Alert (#ffd3cb) is for form errors only.
- **Don't** add drop shadows to panels, buttons or fields.
- **Don't** put specification rows inside cards.
- **Don't** add a second typeface for Devanagari or for numbers.
