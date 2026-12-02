// Per-page titles and meta descriptions (Dec 2026 technical SEO audit) and indexing rules.
// BaseLayout uses pageMeta to override the title/description a page passes in, and robotsFor for the robots tag.

export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    "title": "Glass Company on Cape Cod | The Glass House (GH Glass), Hyannis",
    "description": "Family-owned glass company in Hyannis for 30+ years. Custom shower doors, mirrors, railings and windows across Cape Cod and RI. Get a free estimate."
  },
  "/custom-glass-products/": {
    "title": "Custom Glass & Mirror Products | The Glass House, Hyannis",
    "description": "Custom glass and mirror cut to your size: shelves, mirrors, railings, countertops, wine cellars and fireplace screens. Made in Hyannis. Request a quote."
  },
  "/glass-services/": {
    "title": "Glass Services on Cape Cod | The Glass House",
    "description": "Shower enclosures, mirrors, railings, windows, storefronts and wine cellars, designed and installed by our own Hyannis team. Free estimates on Cape Cod."
  },
  "/glass-services/glass-windows/": {
    "title": "Custom Glass Window Installation on Cape Cod",
    "description": "Window replacement and installation on Cape Cod: new insulated Low-E glass, fogged and broken panes and full windows from our Hyannis team. Free estimates."
  },
  "/glass-services/shower-enclosures/": {
    "title": "Shower Enclosures & Frameless Shower Doors on Cape Cod",
    "description": "Frameless and semi-frameless shower enclosures on Cape Cod, cut to fit and installed by our own Hyannis team. Measured on site. Free estimates."
  },
  "/glass-services/canopies-skylights/": {
    "title": "Glass Canopies & Skylights on Cape Cod | The Glass House",
    "description": "Glass entrance canopies, pergola roofs and skylights for Cape Cod homes and businesses, in laminated safety glass. Book a free site visit from Hyannis."
  },
  "/glass-services/glass-shelves/": {
    "title": "Glass Shelves & Cabinet Shelves on Cape Cod",
    "description": "Floating glass shelves for bars and kitchens and glass cabinet shelves cut to fit, installed across Cape Cod by our Hyannis team. Get a free estimate."
  },
  "/glass-services/sliding-glass-door-repair/": {
    "title": "Sliding Glass Door Repair & Replacement | Cape Cod",
    "description": "Sliding glass door repair and patio door replacement on Cape Cod: new glass for foggy or broken sliders, rollers, tracks and seals. Get a free quote today."
  },
  "/glass-services/glass-window-repair/": {
    "title": "Glass & Window Repair on Cape Cod | The Glass House",
    "description": "Window and glass repair on Cape Cod: broken window glass replaced, emergency glass repair, storefronts and shower glass. Local Hyannis team. Get a quote."
  },
  "/glass-services/foggy-window-repair/": {
    "title": "Foggy Window Repair & Glass Replacement, Cape Cod",
    "description": "Foggy window repair on Cape Cod: we replace fogged double-pane and insulated glass in your existing frames, no new windows needed. Get a free quote today."
  },
  "/glass-services/shower-door-repair/": {
    "title": "Shower Door Repair & Glass Replacement | Cape Cod",
    "description": "Shower door repair on Cape Cod: hinge repair, leaking seals, sliding door rollers and replacement shower glass, by our Hyannis team. Get a free quote now."
  },
  "/glass-services/storm-door-glass-replacement/": {
    "title": "Storm Door Glass Replacement on Cape Cod | Glass House",
    "description": "Storm door glass replacement on Cape Cod: tempered panels cut to fit, plus entry door and sidelight glass. Drop off in Hyannis or we come out. Get a quote."
  },
  "/glass-services/half-wall-shower-glass/": {
    "title": "Half-Wall Shower Glass on Cape Cod | The Glass House",
    "description": "Half-wall shower glass on Cape Cod: glass panels and doors cut to fit knee walls, ledges and sloped ceilings by our Hyannis team. Get a free estimate."
  },
  "/glass-services/custom-cut-glass/": {
    "title": "Custom Cut Glass & Mirrors Cut to Size | Cape Cod",
    "description": "Custom cut glass and mirrors cut to size at our Hyannis shop: mirrors, glass shelves, table tops and cabinet glass with polished edges. Get a quote."
  },
  "/glassworks-areas-we-serve/falmouth-commercial-glass-repairs/": {
    "title": "Commercial Glass and Storefronts in Falmouth, MA",
    "description": "Commercial glass and storefronts in Falmouth, MA, plus shower doors, mirrors and canopies for homes, from our Hyannis team. Request a free estimate."
  },
  "/glassworks-areas-we-serve/mashpee-glass-replacement/": {
    "title": "Mashpee Glass Installation | The Glass House",
    "description": "Glass installation in Mashpee, MA: shower enclosures, mirrors, railings and windows for homes and shops near Mashpee Commons. Get a free estimate."
  },
  "/glass-repair-providence-ri-the-glass-house/": {
    "title": "Custom glass and shower doors in Providence, RI",
    "description": "Custom glass in Providence, RI: shower enclosures, mirrors and glass shelves, made and installed by The Glass House team. Request a free estimate."
  },
  "/glass-repair-orleans-ma-orleans-glass-fast-reliable/": {
    "title": "Glass Installation in Orleans, MA | The Glass House",
    "description": "Custom glass in Orleans, MA: shower doors, mirrors, railings and glass shelves, made and installed by our Hyannis team. Request a free estimate."
  },
  "/glass-services/glass-table-tops/": {
    "title": "Glass Table Tops & Custom-Cut Glass | Cape Cod",
    "description": "Glass table top replacement and custom cut glass on Cape Cod: tops, mirrors and tempered glass cut to size at our Hyannis shop. Walk in or request a quote."
  },
  "/window-glass-replacement-cost-cape-cod/": {
    "title": "What Affects Window Glass Replacement Cost, Cape Cod",
    "description": "What affects window glass replacement cost on Cape Cod: glass type, size, safety glass, access and sliding door repairs, plus how to save. Free estimates."
  },
  "/contact/": {
    "title": "Contact The Glass House | Glass Company in Hyannis, MA",
    "description": "Visit The Glass House at 270 Communication Way, Hyannis, or call (508) 685-2770. Free estimates for glass and mirror work across Cape Cod. Get in touch."
  },
  "/glassworks-areas-we-serve/hyannis/": {
    "title": "Glass Company in Hyannis, MA | The Glass House",
    "description": "Hyannis glass company at 270 Communication Way: shower enclosures, mirrors, windows, railings and storefront glass. See local projects. Free estimates."
  },
  "/glassworks-areas-we-serve/barnstable-glass-window-replacement/": {
    "title": "Custom Glass Window Installation in Barnstable, MA",
    "description": "Window replacement and installation in Barnstable, MA: new insulated glass, fogged panes and full windows for all seven villages. Get a free estimate."
  },
  "/glassworks-areas-we-serve/sandwich-glass-company/": {
    "title": "Window Replacement in Sandwich, MA | The Glass House",
    "description": "Window replacement in Sandwich, MA: new glass for historic and newer homes, fogged and broken panes and full windows. Book a free measure from Hyannis."
  },
  "/glassworks-areas-we-serve/wellfleet-glass-window-repair/": {
    "title": "Wellfleet Glass Window Installation | The Glass House",
    "description": "Window replacement in Wellfleet, MA: new insulated Low-E glass and full windows for cottages and homes, planned around your stay. Get a free estimate."
  },
  "/glassworks-areas-we-serve/chatham-glass-and-mirror-installation/": {
    "title": "Glass, Mirror & Window Installation in Chatham, MA",
    "description": "Glass, mirror and window installation in Chatham, MA: shower doors, mirrors, railings and new window glass, cut to fit older homes. Free local estimates."
  },
  "/glassworks-areas-we-serve/bourne-door-installation/": {
    "title": "Door & Window Replacement in Bourne, MA | The Glass House",
    "description": "Door and window replacement in Bourne, MA: sliding glass doors, patio door glass, entry doors and window glass on both sides of the canal. Free estimates."
  },
  "/glassworks-areas-we-serve/provincetown-glass-repair-service/": {
    "title": "Window Replacement in Provincetown, MA | The Glass House",
    "description": "Window replacement in Provincetown, MA: new window and storefront glass for homes, guest houses and shops, planned ahead from Hyannis. Get a free estimate."
  }
};

// Archive pages that should not be indexed but whose links should still be followed.
const NOINDEX_PATTERNS: RegExp[] = [
  /^\/author\/[^/]+\/?$/,
  /^\/blog\/page\/([2-9]|\d{2,})\/?$/,
  /^\/category\/[^/]+\/page\/([2-9]|\d{2,})\/?$/,
];

export function robotsFor(pathname: string): string {
  return NOINDEX_PATTERNS.some((re) => re.test(pathname)) ? 'noindex, follow' : 'index, follow';
}
