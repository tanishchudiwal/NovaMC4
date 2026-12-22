---
name: NOVA
description: NOVA MC4 solar connectors, one real product shown large on pale sky with indigo panels
colors:
  indigo: "#2c1473"
  indigo-deep: "#1d0b54"
  sky: "#c3d1f8"
  alert: "#ffd3cb"
  mist: "#eef2fe"
  white: "#ffffff"
typography:
  product-line:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.75rem (2.5rem from 60rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  slogan:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1.0625rem (1.25rem from 60rem)"
    fontWeight: 500
    lineHeight: 1.35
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
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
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
    fontWeight: 600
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
    textColor: "{colors.indigo}"
    rounded: "{rounded.field}"
    padding: "0 1.25rem"
    height: "3.75rem"
  warning:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.indigo}"
    rounded: "{rounded.field}"
    padding: "1rem 1.25rem"
---

# Design System: NOVA

## Overview

**Creative North Star: "The Flagship Connector"**

One small black connector is treated like a flagship product. It is cut out of the owner's real photograph, shown very large, and lit against pale sky. Everything around it is quiet: one typeface, one indigo, and large flat panels.

Indigo works in two ways. It is the ink for headings, values and callout lines, and it is the fill for whole panels that carry the actions. Pages alternate full-width sections of mist, white, sky and indigo. Facts sit in plain spaced lists on the section background, without lines or cards around them.

Motion belongs to the product. In the assembly story the parts slide together along the cable and the halves click shut, because that explains how it works. Outside that, controls have only small press and colour responses.

**Key Characteristics:**
- Real product photography at large scale, with fine indigo callouts
- Indigo as ink and as whole panels, on sky, mist and white
- Poppins for every role
- Full-width panels with large rounded top corners
- Pill buttons and generous touch heights
- Flat interface; only the product casts a shadow

## Colors

A cool, nearly single-hue palette: deep NOVA indigo against tints of sky, with the product supplying the contrast.

### Primary
- **NOVA Indigo** (#2c1473): the brand colour and the only text colour on light surfaces. Headings, body text, values, callouts, the logo, solid buttons, and full panels such as the opening sheet, phone action bar and enquiry section.
- **Deep Indigo** (#1d0b54): unselected choices on an indigo panel, and hover for solid and outline buttons.

### Secondary
- **Flyer Sky** (#c3d1f8): the top of the opening gradient, the down conductor section (its wire photo is a cut-out with a soft floor shadow, so it sits on the sky with no edge), the warning box, hairlines between the common questions, and hover for white buttons.

### Tertiary
- **Pale Alert** (#ffd3cb): the ring around an invalid field, on indigo only. The error text itself is white.

### Neutral
- **Mist** (#eef2fe): the page background and the light end of both gradients.
- **White** (#ffffff): the specification panel, text on indigo, the main button on indigo, selected choices and form fields.

Gradients are vertical and used twice: sky into mist at the opening (mist reached at 80%), and mist into sky at the footer. Both are eased, not linear: smoothstep stops #cad6f9, #d9e2fb and #e7edfd at even steps between sky and mist, in plain hex for older Android browsers. The edge fade on the desktop assembly picture uses the same easing.

Text is NOVA Indigo on light surfaces and white on indigo, with no grey, second tint or faded text.

### Named Rules
**The Seal Ring Rule.** Red belongs only to the seal ring in the product photograph. It is never an interface colour. Invalid fields use a Pale Alert ring.

**The Two Surfaces Rule.** On indigo, the main button is white. On sky, mist or white, it is solid indigo.

**The Emblem Rule.** Gold stays inside the Kailas Impex emblem. It is not an accent colour.

## Typography

**Display Font:** Poppins (with sans-serif)
**Body Font:** Poppins (with sans-serif)

**Character:** One geometric family carries every role. Only weights 500, 600 and 700 are loaded; body text starts at 500, and anything under 16px is at least 600.

### Hierarchy
Exact sizes are in the frontmatter.

- **Brand lockup** (the h1): the NOVA logo with its "Electrical Products" line, full width on phones and up to 34rem on desktop, is the biggest thing in the opening. Under it the flyer slogan "Reliable connections for a brighter tomorrow." (500, sentence case, so it doesn't compete with the logo's caps line), then "MC4 solar connectors" (700) as the product line.
- **Figure** (700): voltage names such as "1000 V DC".
- **Headline** (700): section headings.
- **Title** (600): assembly steps and the lab results heading.
- **Phone number** (700, tabular figures): contact numbers, split five and five.
- **Value** (600): the answer in a specification row, in NOVA Indigo under a body-size name.
- **Lead** (500): introductory and step text, at most 34rem wide. Opening and step text grow to 1.25rem on desktop.
- **Body** (500): general text, at most 36rem wide where it runs as a paragraph.
- **Label** (600): form labels, choices and quiet links. Callouts use this weight too, at 1.25rem on desktop.

Headings wrap in balanced lines; paragraphs avoid stray last words.

### Named Rules
**The One Family Rule.** Use Poppins for every role. Make hierarchy with size and weight.

## Layout

Phone first. Sections run the full width, with a fluid side margin (`pad`) and a generous vertical gap (`gap-y`). Content is one column on a phone.

- **From 40rem:** the form becomes two columns and the three product choices sit in a row.
- **From 60rem:** the opening puts the words on the left and the connector on the right (1fr to 1.25fr). The three product choices stack until 75rem, where each fits on one line. Other sections split into two unequal columns with a 6rem gap. Pictures and the main specifications take the wider side (1.25fr to 1fr). Where text introduces a list or form, the right side is wider (1fr to 1.15fr). The phone action bar disappears.
- **Up to 22.5rem:** the header logo, company name and callouts shrink.

The opening screen fills the visible height: heading at top left, two product tabs under it, product in the remaining space, indigo sheet at the bottom. The sheet stacks on a phone and becomes one row on desktop.

The connector is sized from its container, so it stays large on both tall and short screens. It lies at 50 degrees by default, 30 degrees when the space is wide and short, and 36 degrees in the desktop opening, where it fills the full height to the right of the logo and product buttons.

The site is English only. Button text never wraps (`white-space: nowrap`): shorten the words instead. Long addresses and report numbers may break.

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
- **Lines** are 1.5px, for both hairlines and callouts. Hairlines appear only between the common questions; everything else is separated by space.
- **Icons** are simple outlines on a 24-unit grid, shown at 1.375rem with a 2-unit stroke and rounded joins. Ticks use 2.5. They accompany words and take the text colour.

## Components

### Buttons
Large, plain and easy to hit.

- **Shape:** full pill, at least 3.75rem tall; 3.25rem in the phone action bar.
- **White:** the main action on indigo. Hover turns sky.
- **Solid:** the main action on light surfaces. Hover turns deep indigo.
- **Outline:** a secondary action on indigo, with a 2px inset white line. Hover fills with deep indigo.
- **Press:** shrinks to 97% over 0.16s. The same press applies to everything tappable: step numbers, Back, choices, the phone action bar, Call and Find us; phone-number rows in the footer shrink to 98.5% because they are full width. Hover colour changes also take 0.16s and apply only where hover exists.
- **Next step:** on hover its arrow moves 3px forward (computers only).
- **Quiet links:** Call and Find us use an outline icon and a 600-weight label without a fill, beside the main button.

### Focus
A 3px outline with a 3px offset, in a colour that stands out from the surface behind the control. Choices and fields on indigo use white.

### Choices
Pill-shaped radio buttons with the native input kept over the full shape. Unselected choices are deep indigo with white text; the selected one is white with indigo text. When "Ask for a price" picks the product, that choice pulses once (to 105% with a 5px sky ring, 0.6s) as it comes fully into view, so the buyer sees it was chosen for them.

### Fields
- **Style:** borderless white boxes on indigo, 3.75rem tall, with a visible label above and any hint below.
- **Error:** a 3px Pale Alert ring separated by a 3px indigo gap, with a written correction below in white. Focus moves to the first field that needs attention.

### Navigation
- **No header bar:** the page opens on the NOVA lockup, with two product tabs under it, MC4 connector and Down conductor: equal indigo outline pills (2px ring, 600 weight, at least 44px tall) that scroll to the 1000 V / 1500 V specs and to the wire section. They line up with the logo's left edge, scroll away with the page, and neither is ever shown as selected. It is a NOVA brand site; Kailas Impex appears only with the address in the footer.
- **Phone action bar:** Call, Find us and a white Enquire pill, fixed to the bottom while product sections scroll. It ends at the enquiry form.

### Common questions
Between the wire section and the enquiry form, on mist. Questions are 600-weight indigo rows between sky hairlines, with a plus that turns into a cross when open; only one is open at a time. Answers open smoothly where the browser supports animating to auto height, and snap open elsewhere. Facts only from the owner or from the page.

### Specification List
Each row has a body-size name and a larger indigo value below, with 1.5rem between rows. There is no line, table grid or card.

### Wire features
Under the earthing wire photo: High Flexibility, Easy Bending, Smooth Surface, Tangle Free (owner-confirmed claims, after the owner's advert). One row of four on every phone (78 px each at 360), each a 3.5rem circle (4.5rem on desktop) with a drawn line icon and a two-line label. Flexibility matters most, so it comes first in a solid indigo circle and its wave flexes once (1.1s, SMIL, so it runs on old Android browsers) when it comes fully into view; with reduced motion it stays still. The others are 2px indigo rings.

### Warning
A sky box on mist with indigo 600-weight text. It relies on words and contrast, not an alarm colour.

### Connector
The opening picture. Two halves from the owner's product photo share one rotated axis. On first load they slide in from further apart and settle at the resting gap (0.7s, soft stop), then the callouts fade in; with reduced motion they are simply there.

- **Callouts:** a slanted 1.5px indigo line runs from the part to an underlined label. Labels remain horizontal and sit outside the rotated product.
- **Older browsers:** without container units or cos()/sin(), the picture is sized from the screen and the callouts are hidden.

### Exploded view
The assembly story. Cut-outs of each part from the owner's photos (`assets/photos/raw`, sorted in `assets/photos/sorted`), placed in real millimetres along one cable: cap nut, claw, rubber (cable seal), pin, body. Order from the cable end follows the Compass Marine MC4 guide; assembly order and the pin's place follow the Instructables (Ecoboris) MC4 guide: strip, crimp, cap nut on first, pin clicks in with its mouth just behind the barrel mouth, tighten, other half, join and test.

- **Sequence:** seven steps after the Instructables (Ecoboris) guide: parts spread with names and bare copper at the cable end; the pin crimps over the copper; the claw and rubber slip into the cap nut (they come fitted there) and the nut sits behind the pin; the pin clicks into the body; the cap nut slides home; the other half arrives; the halves join. A tap stepper drives it, with nothing pinned and no scroll tricks: seven numbered circles (42 px on phones, 48 px on desktop) (filled up to the current step, which also gets a sky ring), the step text in a box as tall as the longest step, Back (hidden on step 1) and a solid "Next step" pill, and the warning below. Tapping the picture also advances. The last step's button reads "See it again" and loops to step 1. The camera zooms to frame each step. On phones the whole section fits one screen. Without the script, all seven steps show as a plain list. Chosen over sticky scroll storytelling, which failed on a real phone; research favours steppers for discrete steps and linear navigation for low-literacy users.
- **Motion:** parts and camera travel for 0.9s with a soft stop (`cubic-bezier(0.16, 1, 0.3, 1)`). The join is faster at 0.6s (`cubic-bezier(0.6, 0, 0.2, 1)`). Step text: the old step fades out in place in 0.15s, then the new one fades and rises in.
- **Images:** each part is stored no larger than its largest on-screen size, loads lazily at low priority, and keeps a provenance file.
- **Real photos only:** every part is a plain cut-out of a real photo. Re-projected and AI-refined side views were tried and rejected. The claw and rubber photos are slightly angled. The rubber is brightened to the real red measured in the white-paper photos.
- **Reduced motion:** every state still appears, without travel.

### Logos
NOVA is drawn in one colour that follows the text. Its "Electrical Products" line is drawn thicker than the owner's original (`assets/logo`) so it holds up on phones. It is the headline of the opening and spans the footer with its "Electrical Products" line. The gold Kailas Impex emblem sits with the postal address.

## Do's and Don'ts

### Do:
- **Do** show the connector only with cut-outs from the owner's own photos.
- **Do** show the earthing wire in its real green: buyers recognise the coil they have seen before.
- **Do** lead with the NOVA logo; the product comes second.
- **Do** use white buttons on indigo and solid indigo buttons on light surfaces.
- **Do** keep every state of the assembly story available with reduced motion.

### Don't:
- **Don't** ever use the flyer's connector picture.
- **Don't** use red anywhere except the seal ring. Pale Alert (#ffd3cb) is only for the ring around an invalid field.
- **Don't** add drop shadows to panels, buttons or fields.
- **Don't** put specification rows inside cards or between divider lines.
- **Don't** add a second typeface, including for numbers.
