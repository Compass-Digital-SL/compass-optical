# Project handover — FORME Optical

A fictional premium eyewear boutique — a Compass Digital portfolio concept.
Creative direction: **"The Frame Edit"**. Tagline: **See Differently.**

## Files

| File | What it holds |
|---|---|
| `index.html` | All page sections, the product dialog and the request-list drawer |
| `style.css` | Design tokens (top of file), section styles and responsive rules (bottom) |
| `script.js` | `CONFIG`, content data (products, collections, face guide, request types), and all interactions |
| `assets/img/` | 35 Unsplash photos as WebP at 600 / 1200 / 1800 px — see `CREDITS.md` |
| `assets/og.jpg` | Social share image |

It is a plain static site, with no build step, framework or dependencies other than Google Fonts.
To preview it locally, run `python3 -m http.server` in this folder.

## Turning on the real hand-off

Fill in `CONFIG` at the top of `script.js`:

```js
const CONFIG = {
  shopName: 'FORME Optical',
  whatsappNumber: '',   // digits only, international format — enables "Send via WhatsApp"
  whatsappDisplay: '',  // footer display
  contactEmail: '',     // enables "Send by email" and shows in the footer
  address: '', hours: '', instagram: ''
};
```

When a value is empty, the page shows a dashed "to be added" placeholder. The matching send button is disabled and explains why. "Copy request summary" always works. Nothing is invented.

After editing, bump the `?v=` number on `style.css` and `script.js` in `index.html` so browsers fetch the new files.

## How things work

- **Collections (A).** Seven collections drive one image stage. Hover, focus or tap a row to change it. "Explore Collection" applies that collection's filters in the Frame Finder.
- **Signature Frames (B).** 12 concept products are rendered from `PRODUCTS` in `script.js`. Each has a type, shape, material, style and 2–3 sample colourways. The first colourway matches the photograph.
- **Frame Finder (C).** Filters for type, shape, style, material and colour. Choices within a group are combined with OR; groups are combined with AND. Colour matches the photographed colourway. When nothing matches, the empty state says which single filter to remove to get results back.
- **Product dialog.** A native `<dialog>`: it traps focus, closes with Esc or a backdrop click, and returns focus to the element that opened it. Choosing a colourway re-colours the original SVG technical outline, and the note says the photo shows the original colour. The outline has no measurements, so no frame dimensions are invented.
- **Request list.** It replaces a cart: no prices and no checkout. Items are stored in `localStorage` (`forme-request-list`). "Request these frames" pre-fills the consultation form.
- **Face Guide (D).** An accessible tab list with arrow, Home and End keys. Original SVG face outlines show an example frame. The styling disclaimer is shown prominently.
- **Consultation.** Six request types, validated contact fields, an optional product or collection, and an optional message. The calendar starts weeks on Monday, disables past dates and covers 12 months. There are 6 illustrative preferred times. Submitting builds a summary that can be sent by WhatsApp or email, or copied. The page never confirms a booking: the shop must confirm.
- **Motion.** CSS transitions with IntersectionObserver reveals. There is no scroll hijacking or smooth-scroll library, and no GSAP. `prefers-reduced-motion` turns off reveals, the ticker and scroll-cue loops.

## Content rules kept

- There are no prices, stock claims, reviews, statistics, certifications, addresses or contact details.
- Lens services are described without health or performance claims. The blue-light option explicitly makes no health claims.
- The form asks visitors not to share medical information.
- All photography is labelled as stock, not FORME products or premises.

## Design system

- **Palette:** Porcelain `#F3F0E9`, Soft White `#FAF9F6`, Ink `#171817`, Graphite `#454642`, Taupe `#B8AA98`, Smoked Olive `#777B68` / deep `#55584A`, Silver `#BFC2BF`, Accent Orange `#D66A43`. Small orange text uses `#A9492A` for contrast.
- **Type:** Funnel Display (headlines), Funnel Sans (body), Libre Caslon Text italic (editorial moments), Martian Mono (technical labels).
- **Motif:** lens-shaped image masks, thin frame outlines that draw in, measurement lines and the ○ lens mark.
