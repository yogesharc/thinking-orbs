/**
 * The site's traffic for /advertise, copied by hand from Vercel Analytics (last 30 days). Vercel counts
 * a visitor once a day, so these are visitors, never "unique people".
 */
export const TRAFFIC = {
  visitors: 3657,
  pageViews: "~6K",
  desktop: "88%",
  countries: [
    { name: "United States", visitors: 717 },
    { name: "India", visitors: 683 },
    { name: "Germany", visitors: 193 },
    { name: "France", visitors: 122 },
    { name: "United Kingdom", visitors: 122 },
    { name: "China", visitors: 117 },
    { name: "Japan", visitors: 111 },
    { name: "Singapore", visitors: 101 },
  ],
  /**
   * Vercel's "other" row as it reports it. Its country rows add up to a little more than `visitors`
   * (3,764 against 3,657): Vercel's breakdowns don't sum to its total. Copy both as reported rather than deriving one.
   */
  otherCountries: 1598,
};
