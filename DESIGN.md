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

<!-- impeccable:design-map -->
Name: NOVA
Colors: primary: indigo #2c1473; secondary: sky #c3d1f8; tertiary: alert #ffd3cb; neutral: mist #eef2fe; primary: indigo-deep #1d0b54; neutral: white #ffffff
Fonts: Poppins (product-line, slogan, figure, headline, title, phone-number, value, button, lead, body, label, caption)
Spacing: pad clamp(1.125rem, 4vw, 4rem), gap-y clamp(4.5rem, 10vw, 8.5rem), column-gap 6rem
Radius: field 1.25rem, choice 1.75rem, pill 2rem, panel clamp(1.75rem, 4vw, 3rem)
North Star: "The Flagship Connector"
Rules:
- The Seal Ring Rule. Red belongs only to the seal ring in the product photograph.
- The Two Surfaces Rule. On indigo, the main button is white.
- The Emblem Rule. Gold stays inside the Kailas Impex emblem.
- The One Family Rule. Use Poppins for every role.
- The Product Shadow Rule. Only the product casts a shadow.
Elevation:
- Product shadow: filter: drop-shadow(-0.6rem 0.7rem 0.7rem rgb(44 20 115 / 0.3))
Don't:
- Don't ever use the flyer's connector picture.
- Don't use red anywhere except the seal ring.
- Don't add drop shadows to panels, buttons or fields.
- Don't put specification rows inside cards or between divider lines.
- Don't add a second typeface, including for numbers.
Do:
- Do show the connector only with cut-outs from the owner's own photos.
- Do show the earthing wire in its real green: buyers recognise the coil they have seen before.
- Do lead with the NOVA logo; the product comes second.
- Do use white buttons on indigo and solid indigo buttons on light surfaces.
- Do keep every state of the assembly story available with reduced motion.
Map: assets/photos/raw
Map: assets/photos/sorted
Map: assets/logo
Full: .impeccable/design-full.md (read a section when you need its detail)
