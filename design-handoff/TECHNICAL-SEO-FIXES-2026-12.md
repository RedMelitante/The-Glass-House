# The Glass House — technical SEO fixes

Fixes from the Dec 2026 technical audit. Drop these files into the Astro project; the design files are already updated.

| Issue | Fix | Where |
|---|---|---|
| Old URLs return 404 | 301 redirects | `public/_redirects` |
| Archive pages are indexable | `noindex, follow` on author, blog page 2+ and category page 2+ | `src/data/seo.ts` + `src/components/SeoHead.astro` |
| Thin hub pages | 300–360 word intro with links to every child page | `design/Services`, `Products`, `Areas`, `Contact` |
| Meta descriptions too long | Rewritten to 140–155 characters | `src/data/seo.ts` (home, products, services) and 22 blog posts in `src/content/blog/` |

## 1. Old URL redirects
`public/_redirects` (Cloudflare format, 301, with and without trailing slash):

| Old URL | New URL |
|---|---|
| /custom-mirrors/ | /glass-services/custom-mirrors/ |
| /glass-railings/ | /glass-services/glass-railings/ |
| /glass-fireplace-screen/ | /glass-services/fireplace-screens/ |
| /glass-storefront/ | /glass-services/glass-storefront/ |
| /glassworks-areas-we-services/rhode-island-mirror-replacement/ | /glassworks-areas-we-serve/rhode-island-mirror-replacement/ |
| /shower-con-height | /shower-curb-height-ledges-wall-anchoring-what-homeowners-should-know/ |

The Rhode Island area page must be built at `/glassworks-areas-we-serve/rhode-island-mirror-replacement/` so the last-but-one rule lands on a real page. After launch, check each old URL returns 301 → 200.

## 2. noindex on archive pages
Add `<SeoHead title=… description=… />` to the base layout's `<head>`. It outputs:
- `noindex, follow` for `/author/orny-beltrame/` (and any author), `/blog/page/2/` to `/blog/page/8/` and up, `/category/<name>/page/2/` and up
- `index, follow` everywhere else, plus a canonical tag and the meta description

Also leave these archive pages out of `sitemap.xml` (filter them in `@astrojs/sitemap`).

## 3. Hub page copy
Services, Products, Areas and Contact each got a new section above the closing call-to-action band (above the footer on Contact). It has 300–360 words of intro and service-area copy with links to every child page, and the same fonts, colors and spacing as the rest of the page. Build it from the updated design files in `design/`.

## 4. Meta descriptions
- Home, `/custom-glass-products/` and `/glass-services/`: in `src/data/seo.ts` (`pageMeta`).
- Blog posts: the 22 posts in `src/content/blog/` have the new `description` in their frontmatter. Replace the old files with these.

## 5. Page improvements (Dec 2026, second round)
The design files in `design/` carry all of these. Titles and meta descriptions are in `src/data/seo.ts`; JSON-LD helpers in `src/data/schema.ts`.

| Page | What changed |
|---|---|
| Home | Title "Glass Company on Cape Cod \| The Glass House (GH Glass), Hyannis"; real Google map instead of the placeholder; the "Orny Beltrame" H2 is now "Meet the team behind The Glass House" (his name moves to the line below) |
| Contact | Google map of the shop under "Visit the shop" |
| Hyannis | 1,000+ words: shop address and hours box, recent Hyannis and Hyannis Port jobs, homes, businesses, waterfront, process, links to every service, FAQ, real map |
| Windows service | Title "Window Replacement & Installation on Cape Cod"; sections on energy-efficient glass, framed vs frameless and process & cost, each linking to its blog post; longer FAQ; links to all 19 town pages (Sandwich and Wellfleet linked twice) |
| Barnstable, Sandwich, Wellfleet, Provincetown | Window-led H1 and title, windows section with window photos; Sandwich and Wellfleet also get an FAQ |
| Chatham | Windows section, new title, link to the Chatham cost post (post retitled "Glass Installation Cost in Chatham, MA: 2026 Price Guide" and links back) |
| Bourne | H1/title "Door & Window Replacement in Bourne, MA"; doors and windows section linking to the new sliding-door page |
| Falmouth | Canopies & skylights section linking to the canopies service page |
| Sliding glass doors (new) | Now "Sliding Glass Door Repair & Replacement" (see §6): `design/Service-SlidingDoors.dc.html`, route `/glass-services/sliding-glass-door-repair/`; added to header, footer, services hub, town pages and site map |
| All service pages | Reviews section (the 3 real Google reviews + 5.0 rating badge); a "see glass and edge options" link to the matching product page with unique wording on each page; Service schema |
| Shower service | Frameless vs semi-frameless, glass thickness, hardware finishes, what affects the price (no prices) and links to the shower blog cluster |
| Canopies service | Residential canopy examples and a skylight section |
| Shelves service | Cabinet-shelf section (no "cut glass shelves online" targeting) |
| All product pages | "Installation" band linking to the matching service page with a clear anchor, e.g. "Glass shelf installation on Cape Cod", unique copy per page; Product schema |
| Blog posts | Every post has a `cta` block in its frontmatter (title, text, matching service URL). The post template shows it as a call-to-action box with "Get a free estimate" and the service link. Map of all 69 posts: `src/data/blogCta.ts` |

Notes for the developer:
- Town page H1s are now set per town (`h1A` / `h1B` in the Area data). The hero label also shows the correct region now (it said "Lower Cape" for every town) and the Custom Mirrors link on town pages goes to the mirrors service page instead of the product page.
- Maps use a Google Maps embed of the business address. If you'd rather show the exact Google Business Profile card, replace the iframe `src` with the embed code from Google Maps → the listing → Share → Embed a map.
- Reviews on service pages are the client's real Google reviews. Don't add `aggregateRating` to Service or Product schema; Google doesn't show stars for a business's own reviews on its own pages.
- Product schema has no price or offers on purpose (prices are quoted per job), so it won't produce product rich results; it still describes the product for search engines.
- Fixed a small bug in the Service and Product templates (`es0` → `es[0]`) that stopped the layout switching to mobile on narrow screens.

## 6. New repair & replacement pages (Dec 2026, third round)
All built on the Service template with a **quote form in the hero** (above the fold), process steps, a "how we price" section (no prices), real job photos, reviews, FAQ and links to related pages.

| Page | Route | Design file | Title (<60) |
|---|---|---|---|
| Glass & Window Repair | `/glass-services/glass-window-repair/` | `Service-Repair.dc.html` | Glass & Window Repair on Cape Cod \| The Glass House |
| Sliding & Patio Door Glass Repair and Replacement | `/glass-services/sliding-glass-door-repair/` | `Service-SlidingDoors.dc.html` | Sliding Glass Door Repair & Replacement \| Cape Cod |
| Foggy Window Glass Replacement | `/glass-services/foggy-window-repair/` | `Service-Foggy.dc.html` | Foggy Window Repair & Glass Replacement, Cape Cod |
| Shower Door Repair | `/glass-services/shower-door-repair/` | `Service-ShowerRepair.dc.html` | Shower Door Repair & Glass Replacement \| Cape Cod |
| Storm Door Glass Replacement | `/glass-services/storm-door-glass-replacement/` | `Service-StormDoor.dc.html` | Storm Door Glass Replacement on Cape Cod \| Glass House |
| Glass Table Tops & Custom-Cut Glass | `/glass-services/glass-table-tops/` | `Service-TableTops.dc.html` | Glass Table Tops & Custom-Cut Glass \| Cape Cod |
| Blog: What Affects Window Glass Replacement Cost | `/window-glass-replacement-cost-cape-cod/` | `src/content/blog/window-glass-replacement-cost-cape-cod.md` | What Affects Window Glass Replacement Cost, Cape Cod |

- The earlier "Sliding Glass Doors" page was retargeted to repair & replacement instead of adding a second, competing sliding-door page.
- **Schema on each new page:** `serviceSchema(...)` and `faqPageSchema(page.faqs)` from `src/data/schema.ts`. Pass the same FAQ list the page shows (it's in the Service data, `S[key].faqs`).
- **Internal links:** a "Repair & replacement" block with all six pages on the homepage, the services hub and the Hyannis, Barnstable, Falmouth, Yarmouth and Sandwich town pages (`hasRepairs` in the Area data); "Glass & Window Repair" in the footer; all pages on the site map. The cost post links to the repair, sliding door and foggy window pages, and the repair and sliding door pages link back to it.
- **Quote form:** `#quote` in the hero. Wire it to the same form handler as the estimate form; it has name, phone, a "what needs fixing" choice, town and an optional photo upload.
- **No prices.** The Glass House doesn't publish prices. The new pages, the service FAQs, the shower page and the cost post explain what affects the price and point to a free measure and written quote instead. Don't add price ranges or `offers` with prices in schema.
- **Photos to replace when available:** the storm door page uses general door and entrance photos (there were no storm door photos in the library). The other pages use real project photos.
