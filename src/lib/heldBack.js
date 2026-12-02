// Pages that are built into the code but not published yet.
//
// While a page is listed here it is not generated, and every link to it is left out of the site's menus,
// link lists and repair blocks. To publish them, empty these lists.

/** Service keys (see SERVICE_SLUGS in routes.ts) whose pages are held back. */
export const HELD_BACK_SERVICES = ['repair', 'slidingdoors', 'foggy', 'showerrepair', 'stormdoor', 'tabletops', 'halfwall', 'customcut'];

/** Blog posts (slugs) that are held back. Their Markdown is kept in design-handoff/held-back/. */
export const HELD_BACK_POSTS = ['window-glass-replacement-cost-cape-cod'];

const REPAIR_KEYS = ['repair', 'slidingdoors', 'foggy', 'showerrepair', 'stormdoor', 'tabletops'];
const MADE_TO_MEASURE_KEYS = ['halfwall', 'customcut'];
const isLive = (keys) => keys.every((k) => !HELD_BACK_SERVICES.includes(k));

/** False while the six repair & replacement pages are held back: hides the "Repair & replacement" blocks. */
export const REPAIR_PAGES_LIVE = isLive(REPAIR_KEYS);

/** False while the half-wall and custom-cut pages are held back: hides the "Made to measure" blocks. */
export const MADE_TO_MEASURE_LIVE = isLive(MADE_TO_MEASURE_KEYS);

// Every way the code refers to a held-back page: its design file name and its URL.
const SERVICE_FILES = {
  repair: ['Service-Repair.dc.html', '/glass-services/glass-window-repair/'],
  slidingdoors: ['Service-SlidingDoors.dc.html', '/glass-services/sliding-glass-door-repair/'],
  foggy: ['Service-Foggy.dc.html', '/glass-services/foggy-window-repair/'],
  showerrepair: ['Service-ShowerRepair.dc.html', '/glass-services/shower-door-repair/'],
  stormdoor: ['Service-StormDoor.dc.html', '/glass-services/storm-door-glass-replacement/'],
  tabletops: ['Service-TableTops.dc.html', '/glass-services/glass-table-tops/'],
  halfwall: ['Service-HalfWall.dc.html', '/glass-services/half-wall-shower-glass/'],
  customcut: ['Service-CustomCut.dc.html', '/glass-services/custom-cut-glass/'],
};
const HELD_BACK_REFS = new Set([
  ...HELD_BACK_SERVICES.flatMap((k) => SERVICE_FILES[k] || []),
  ...HELD_BACK_POSTS.map((slug) => `/${slug}/`),
]);

const isHeldBackRef = (v) => typeof v === 'string' && HELD_BACK_REFS.has(v);
const pointsToHeldBack = (item) =>
  Array.isArray(item)
    ? item.some(isHeldBackRef)
    : item !== null && typeof item === 'object' && Object.values(item).some(isHeldBackRef);

/** Returns page data with every list item that links to a held-back page removed (recursively). */
export function withoutHeldBack(value) {
  if (Array.isArray(value)) return value.filter((item) => !pointsToHeldBack(item)).map(withoutHeldBack);
  if (value !== null && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withoutHeldBack(v)]));
  }
  return value;
}
