# Lavin v1: 10-day roadmap with Claude Code

Start: Sat 28 Nov 2026 · Launch: Mon 7 Dec 2026

## Every session (the loop)
1. `/clear` to start fresh, so old context doesn't confuse Claude.
2. Press **Shift+Tab twice** for **plan mode**, then paste the day's prompt.
3. Read the plan. Push back if it's too big or adds libraries. Approve.
4. Let it build. Then run `npm run dev` and check at 375px width.
5. Ask: *"Explain each file you changed in 2 sentences, like I'm a junior."*
6. Commit: `git add -A && git commit -m "feat: ..."`, then push (auto-deploys).
7. Tick the box below and write a 3-sentence summary in `docs/LOG.md`.

**Pro plan limits:** usage resets every few hours. Keep prompts focused, use `/clear` between features,
and do small fixes (colors, text, spacing) yourself to save usage.

---

## Day 1 · Sat 28 Nov: foundation
- [ ] Prompt:
  > Read CLAUDE.md and docs/design/README.md. Set up the project: Vite + React + TypeScript (strict), Tailwind v4 with all color tokens from CLAUDE.md in `@theme`, self-hosted Vazirmatn (weights 200–700), RTL html, React Router with empty pages for every v1 route in docs/design/README.md, Vitest. Create `src/lib/shop.ts` with the shop facts. Plan first.
- [ ] Prompt:
  > Build `Header` (luxe variant from docs/design/Header.dc.html), `Footer` (docs/design/Footer.dc.html) and a `Button` component (primary, ghost, link). Header shows the bag count as a prop for now. Mobile-first: on phones the nav scrolls horizontally.
- [ ] Push to GitHub, connect to Vercel or Netlify, open the live link on your phone.
- [ ] Send the owner the content checklist (`docs/CONTENT.md`).

## Day 2 · Sun 29 Nov: backend
- [ ] Prompt:
  > Write a Supabase SQL migration for the data model in CLAUDE.md, with Row Level Security: public read; insert/update/delete only for authenticated users. Add an images storage bucket with public read. Then write `src/lib/supabase.ts` and typed data functions in `src/lib/products.ts`: getProducts({category, subcategory, mood}), getProductBySlug, getFeatured. Plan first and explain RLS to me.
- [ ] Run the SQL in Supabase, add `.env.local` with the URL and anon key (never commit it).
- [ ] Add 10 real products with variants and images.

## Day 3 · Mon 30 Nov: components + category page
- [ ] Prompt:
  > Build ProductCard, Chip (filter button), and the Category page from docs/design/Category.dc.html at `/shop/:category`. Department tabs (perfume, makeup, accessory) and subcategory chips filter real Supabase data. Keep filters in the URL (`?sub=women`) so links are shareable. Loading skeleton, empty state, error state.
- [ ] Ask Claude to write `formatToman()` and `toFaDigits()` in `src/lib/format.ts` with tests.

## Day 4 · Tue 1 Dec: product page
- [ ] Prompt:
  > Build the Product page from docs/design/Product.dc.html at `/product/:slug`. Components: ImageGallery, VariantPicker (size buttons for perfume, round shade swatches for makeup), QtyStepper, Accordion (native details/summary). "Add to bag" is wired on Day 5, so for now just log it. Breadcrumb. 404 if the slug doesn't exist.

## Day 5 · Wed 2 Dec: the bag (core feature)
- [ ] Prompt:
  > Implement the bag: BagContext with add/remove/setQty, saved to localStorage with try/catch. Wire "Add to bag" and the header count. Write `buildOrderMessage(items, name, city)` in src/lib/order.ts as a pure function. Write the tests FIRST, then the function. Then build the Bag page from docs/design/Bag.dc.html with the copy-and-open-DM flow and the copy-failed fallback.
- [ ] Prompt:
  > Add the How ordering page from docs/design/HowOrdering.dc.html, shortened to the essentials.

## Day 6 · Thu 3 Dec: remaining pages
- [ ] Prompt:
  > Build the Home page from docs/design/Main.dc.html using real featured products. Use photos, not video. Lazy-load images below the fold.
- [ ] Prompt:
  > Build About, Contact and NotFound from their design files. All shop facts come from src/lib/shop.ts.

## Day 7 · Fri 4 Dec: test + owner preview
- [ ] Prompt:
  > Review the whole app as a senior frontend engineer: accessibility, RTL bugs, mobile layout at 375px, image sizes, TypeScript issues, missing loading/error states. List problems by priority. Don't fix yet.
- [ ] Fix the top 5 (with Claude or yourself).
- [ ] Test on 2 real phones **inside Instagram's in-app browser** (send yourself the link in a DM).
- [ ] Send the owner a preview: what's confusing? what's missing? would your customers use it?

## Day 8 · Sat 5 Dec: perfume finder
- [ ] Prompt:
  > Build the perfume finder from docs/design/Quiz.dc.html at `/finder`. Keep the 5 steps. On the result screen, show 3 real perfumes from Supabase matching the chosen mood. Put the scoring/matching logic in src/lib/finder.ts as a pure function with tests. Use images instead of the video placeholders.

## Day 9 · Sun 6 Dec: luxury polish day
- [ ] Prompt:
  > Act as a creative director for a luxury perfume house. Review every page against the "Luxury bar" in CLAUDE.md and the design files. List the 10 changes that would most raise the feeling of luxury (spacing, type, image treatment, motion, copy). Don't code yet.
- [ ] Prompt (pick the top 5 from that list):
  > Implement items 1–5. Add slow section reveals and page transitions with Motion, image fade-in on load, 1.03 hover zoom on product cards, a swipeable gallery on phones (Embla). Everything off under prefers-reduced-motion. Keep performance: no layout shift, lazy images.
- [ ] Optional: one Higgsfield hero video on Home (muted, looping, under ~2 MB, with a poster image). Skip it if it slows the first view.
- [ ] Admin panel moves to v2. Until then, products are added in the Supabase dashboard (or ask Claude to add them).

## Day 10 · Mon 7 Dec: launch
- [ ] Fix the owner's Day 7 feedback.
- [ ] Prompt:
  > Add SEO basics: page titles and descriptions per page in Persian, Open Graph image for sharing on Instagram/Telegram, favicon, robots.txt. Then check bundle size and image sizes and suggest the top 3 speed improvements.
- [ ] README with screenshots, stack, and what you learned (have Claude draft it, then rewrite it in your words).
- [ ] 🚀 Final deploy. Owner adds the link to the Instagram bio.

## v2 (after launch)
Admin panel for the owner · Brands page · browse by scent notes · Higgsfield product videos · analytics.
