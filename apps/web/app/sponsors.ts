/**
 * Paid sponsors, added by hand once a sponsor has paid and sent their details. Logos go in
 * `public/sponsors/`; `logoDark` is for a logo that doesn't read on the dark theme. Remove a sponsor
 * when their subscription is cancelled or expires: the webhook emails when that happens.
 */
export type Sponsor = { name: string; url: string; logo: string; logoDark?: string };

export const sponsors: Sponsor[] = [
  { name: "Dray", url: "https://drayhq.com?ref=thinkingorbs.com", logo: "/sponsors/dray.svg", logoDark: "/sponsors/dray-dark.svg" },
];

/** How many sponsors the site takes at once. */
export const SLOTS = 4;
/** The monthly price shown on /advertise, in USD. The charge itself is the Dodo product's price: change both together. */
export const PRICE = 49;

export const slotsLeft = Math.max(0, SLOTS - sponsors.length);
