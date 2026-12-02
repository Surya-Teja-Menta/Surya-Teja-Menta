---
name: Surya Teja Menta
description: Personal portfolio as one geometric composition on black, travelled non-linearly.
colors:
  sky: "#050505"
  sky-raised: "#121212"
  bone-paper: "#f4efe6"
  paper-muted: "#c9c4ba"
  paper-faint: "#9a958c"
  signal-red: "#e63b2e"
  signal-yellow: "#f2b705"
  signal-blue: "#2457ff"
  hairline: "rgba(244, 239, 230, 0.16)"
  hairline-strong: "rgba(244, 239, 230, 0.42)"
typography:
  display:
    fontFamily: "Century Gothic, CenturyGothic, Apple Gothic, Questrial, sans-serif"
    fontSize: "clamp(2.6rem, 1.2rem + 7.4vw, 7.2rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Century Gothic, CenturyGothic, Apple Gothic, Questrial, sans-serif"
    fontSize: "clamp(2rem, 1.2rem + 3vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Century Gothic, CenturyGothic, Apple Gothic, Questrial, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 1vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "Century Gothic, CenturyGothic, Apple Gothic, Questrial, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Century Gothic, CenturyGothic, Apple Gothic, Questrial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    letterSpacing: "0.1em"
rounded:
  pill: "999px"
  disc: "50%"
spacing:
  gutter: "clamp(1.1rem, 0.6rem + 2.4vw, 3rem)"
  header: "4.4rem"
components:
  text-action-solid:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.sky}"
    height: "44px"
    padding: "0 1.2rem"
  text-action:
    textColor: "{colors.bone-paper}"
    height: "44px"
  graph-chip:
    backgroundColor: "transparent"
    textColor: "{colors.paper-muted}"
    rounded: "{rounded.pill}"
    height: "40px"
  graph-chip-active:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.sky}"
    rounded: "{rounded.pill}"
  rail-item:
    textColor: "{colors.bone-paper}"
    padding: "1.4rem"
  rail-item-hover:
    backgroundColor: "{colors.bone-paper}"
    textColor: "{colors.sky}"
---

# Design System: Surya Teja Menta

## Overview

**Creative North Star: "Composition on Black"**

The home page is one large geometric composition, in the spirit of Bauhaus and Kandinsky, laid on a black ground. Circle, square and triangle are the whole vocabulary, in three flat primaries plus bone paper. You do not scroll a column; scrolling moves a camera along a zigzag path across a 3 x 3 plane of panels, with parallax outline shapes drifting behind.

Black is the owner's pinned ground and Century Gothic is the owner's pinned typeface. No gradients, glows, glass or shadows: colour is flat, structure is hairline.

**Key Characteristics:**
- One plane, seven panels, diagonal travel with dwell and snap, a minimap to jump.
- Flat primary fills used sparingly and meaningfully; paper type on black.
- Rails and the graph carry content that does not fit a panel.
- Face first: the portrait is a large circle at the top of the first screen.

## Colors

- **Sky (#050505)** is every ground. **Sky raised (#121212)** only as a photo backing.
- **Bone paper (#f4efe6)** for headings and primary text; **paper muted** for reading text; **paper faint** for annotations.
- **Signal red (#e63b2e)** marks the first shape of any set and the SAP domain; **signal yellow (#f2b705)** marks what is current, primary actions and the live h:m:s; **signal blue (#2457ff)** marks machine learning and vision.
- Hairlines are paper at 16% and 42%.

## Typography

Century Gothic throughout: bold for display and titles, regular for text. Questrial is the free fallback for devices without Century Gothic. Tight tracking on display (-0.045em); uppercase tracked labels for navigation only. Numbers sit in fixed-width cells so the clock does not jitter.

## Layout

- Home (wide screens): the page itself does not scroll. One wheel gesture, swipe or key press moves the camera exactly one panel along a curved path (Catmull-Rom spline through the panel positions); links and the dot menu jump to any panel.
- Panel order: Hello, Now, Work, About, Skills, Adyora, Writing, Projects, Connect, spaced so only one panel is ever on screen at rest.
- Below 900px wide, on short screens, with reduced motion or without JS: panels stack in one column, rails scroll sideways, nothing is hidden.
- Inner pages (Work, About) are normal pages; each section opens on a rule with a short bold red tab.

## Elevation & Depth

Flat. No shadows. Depth comes from parallax outline shapes behind the plane (moving at 46% of the camera) and from overlap (the red disc behind the portrait).

## Shapes

Circle (disc, portrait, pills at 999px), square, triangle (three-point clip-path). The same three shapes mark list items, Adyora forms and graph domains (colour plus shape, so the graph reads without colour).

## Components

- **Portrait:** lit photo cropped to the face (`me-lit.jpg`, derived from `my.jpeg` with a shadow-lift tone curve), circular, paper ring, red disc behind.
- **Clock:** live years, months, days and h:m:s from a start date, easing up from zero once.
- **Knowledge graph:** SVG force layout of 46 technologies and 74 links; domain filter chips; drag a node; select a node to dim all but its neighbours and list them; keyboard operable.
- **Rail:** horizontal scroll-snap list of bordered items that invert on hover.
- **Minimap:** 3 x 3 squares, yellow for the current panel.
- **Text action:** bold paper text with a 2px underline; solid yellow variant for the primary action.

## Do's and Don'ts

- Do keep the ground black and the type Century Gothic.
- Do use flat colour and the three shapes only.
- Do keep every panel complete at 100vw x 100svh and every number computed from real dates.
- Don't add gradients, glow, glass, drop shadows, icon cards, or a label above a heading.
- Don't use stars, constellations or sky imagery (the owner removed that theme).
- Respect reduced motion: no camera travel, no parallax, no count-up.
