# Design handoff — notes

- `design/`, `BUILD-BRIEF.md` and `image-manifest.csv` hold the latest design. The November update replaced the
  Service, Product, Area and Gallery templates and their preview wrappers (see `WHAT-CHANGED-2026-11.md`).
- That update renamed 59 of the original photos (each name now matches its photo). The site's code uses the new
  names everywhere; `image-renames-2026-11.json` maps each old name to its new one. Design files that were not
  part of the update (Home, Services, About, …) still use the old names inside `design/`.
- December 2026: technical SEO update (`TECHNICAL-SEO-FIXES-2026-12.md`). Its code files were adapted to the site
  rather than copied: titles, descriptions and noindex rules live in `src/lib/seo.ts` and are applied by
  `BaseLayout`; schema helpers are in `src/lib/site.ts`; its blog posts were merged into ours keeping the locally
  hosted images. The design's Service hero had an unclosed `<div>` (photo variant), fixed in `src/views/Service.astro`.
- Held back for now (Dec 2026): the six repair & replacement service pages and the window glass replacement cost
  post. Their content and the quote-form hero are in the code; `src/lib/heldBack.js` stops them being built and
  drops every link to them. The post's Markdown is in `held-back/`. To publish: empty the lists in heldBack.js
  and move the post back to `src/content/blog/`.
- December 2026, fourth round (`TECHNICAL-SEO-FIXES-2026-12.md` §7): the retitles are live (glass windows,
  Barnstable, Wellfleet, Falmouth, Mashpee, and the Orleans and Providence posts). The Providence post keeps its
  design card photo through `PREVIOUS_TITLES` in `src/lib/blog.ts`. The two new pages, Half-Wall Shower Glass
  (`halfwall`) and Custom-Cut Glass & Mirrors (`customcut`), are held back the same way: their content is in
  `src/data/service.js`, and the "Made to measure" blocks show only when both are published
  (`MADE_TO_MEASURE_LIVE`). Their footer links are dropped automatically. While the half-wall page is held back,
  the half-wall blog post keeps its shower enclosure CTA; switch it to the half-wall page when it goes live.
  The package's `blogCta.ts`, `seo.ts` and `schema.ts` are not copied (see above).
- The site goes beyond the design in a few places (see the main README): Cotuit, Centerville, Plymouth and
  Portsmouth RI town pages; the town-page label shows each town's real state and region instead of the design's
  fixed "MA · Lower Cape"; per-town hero crop (Portsmouth).
