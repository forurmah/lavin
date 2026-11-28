# How to read these design files

Each `*.dc.html` file is one page of the approved Lavin design, exported from a design canvas.
They are **references only**. Do not import them, run them or copy their structure literally.

## The format
- The visible markup is inside `<x-dc> … </x-dc>`. Inline `style="…"` shows the exact spacing, sizes and colors.
- `<helmet>` holds page-level CSS (hover and focus styles). Ignore its Google Fonts link: we self-host Vazirmatn.
- `{{ something }}` is a value computed in the `<script type="text/x-dc">` block at the bottom
  (class `Component`, method `renderVals()`). Read that script to see the real text, sample data and interactions.
- `<sc-for list="{{ items }}" as="x">` = a loop (`items.map(...)` in React).
- `<sc-if value="{{ cond }}">` = conditional rendering (`{cond && ...}`).
- `<dc-import name="Header" …>` = use the shared component from `Header.dc.html` / `Footer.dc.html`.
- `./support.js` belongs to the canvas tool. Ignore it.
- Text in `[square brackets]` is a placeholder for real content from the shop owner.

## Pages
| File | Page | Route | Version |
|---|---|---|---|
| DesignSystem.dc.html | Tokens and typography | – | reference |
| Header.dc.html | Header (use the `luxe` variant everywhere) | – | v1 |
| Footer.dc.html | Footer | – | v1 |
| Main.dc.html | Home | `/` | v1 |
| Category.dc.html | Category listing with filters | `/shop/:category` | v1 |
| Product.dc.html | Product page (perfume sizes or makeup shades) | `/product/:slug` | v1 |
| Bag.dc.html | Bag + send in Instagram DM | `/bag` | v1 |
| HowOrdering.dc.html | How ordering works | `/ordering` | v1 (short) |
| About.dc.html | About the shop | `/about` | v1 |
| Contact.dc.html | Contact | `/contact` | v1 |
| NotFound.dc.html | 404 | `*` | v1 |
| Quiz.dc.html | Perfume finder quiz | `/finder` | Day 8 |

Brands and Notes pages are in the canvas but are v2. Not included here.
