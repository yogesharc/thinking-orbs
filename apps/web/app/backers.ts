/**
 * Paid sponsors, added by hand from the Dodo dashboard: each subscription there carries the company
 * name and website checkout asked for, and the logo comes from that website. Logos go in
 * `public/backers/`; `logoDark` is for a logo that doesn't read on the dark theme. Remove a sponsor once their subscription ends.
 * Ad blockers hide anything whose path, id or class says "ad" or "sponsor", hence "backers" here.
 */
export type Backer = { name: string; url: string; logo: string; logoDark?: string };

export const backers: Backer[] = [
  { name: "Dray", url: "https://drayhq.com?ref=thinkingorbs.com", logo: "/backers/dray.svg", logoDark: "/backers/dray-dark.svg" },
];

/** How many sponsors the site takes at once. */
export const SLOTS = 4;
/** The monthly price shown on /advertise, in USD. The charge itself is the Dodo product's price: change both together. */
export const PRICE = 49;

export const slotsLeft = Math.max(0, SLOTS - backers.length);
