---
name: risograph-zine
title: Risograph Zine
domain: print
feeling: made by a friend last night, and there are only 60 copies
from: small presses and copy shops, using Japanese stencil duplicators
by: prathmesh-garule
status: starter
palette: ["#F4F1E6", "#FF48B0", "#0078BF", "#FFE800"]
---

# Risograph Zine

## What it believes

Limits are the style. The machine lays down one ink at a time, never quite in the same place, and that small failure is why people keep the thing.

## Do

- Choose two inks, three at most. Every other colour must come from overlapping them (`mix-blend-mode: multiply`).
- Shift one ink layer 2 to 4px off the other. Shift it the same way everywhere, as a real plate would be.
- Make tone with visible dots or grain, never with a smooth fade.
- Draw shapes as if cut with scissors: slightly wrong curves, corners that don't quite meet.
- Leave an unprinted margin around the page.

## Refuse

- Solid black as a third "free" colour. If you want dark, overprint two inks.
- Photorealism, glow, transparency that isn't ink on ink.
- A paper-texture JPEG doing the work the ink should do.

## The human mark

Something handwritten that wasn't planned: a correction, an edition number, an arrow pointing at the good bit.

## How AI gets it wrong

It adds grain over a full-colour picture and calls it riso. Count the inks. If you can't name them, it is a filter.

## In practice

- **Web:** define the inks as two CSS variables and forbid all others. Multiply every overlap.
- **Image:** "two-colour risograph, fluorescent pink and blue, visible overprint where they cross, misregistered, halftone, cut-paper shapes".
- **Video:** 8 to 12 frames per second, with the registration wobbling a little on each frame.

## Look at

- Any small-press table at a zine or art book fair, in person if you can
- Your local riso studio's ink swatch chart, which is the real palette

## Check

- Can you name every ink?
- Is there at least one place where two inks overlap and make a third colour?
- Would it still work photocopied?
