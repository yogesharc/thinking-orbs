/**
 * The site's traffic for /advertise, copied by hand from Vercel Analytics (last 30 days). Vercel counts
 * a visitor once a day, so these are visitors, never "unique people".
 */
export const TRAFFIC = {
  visitors: 3657,
  pageViews: "~6K",
  desktop: "88%",
  /** Visitors per week, oldest first. */
  weeks: [
    { week: "Nov 16", visitors: 715 },
    { week: "Nov 23", visitors: 847 },
    { week: "Nov 30", visitors: 911 },
    { week: "Dec 7", visitors: 975 },
  ],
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
  otherCountries: 1598,
  /** `search` marks the search engines, drawn in the accent. */
  referrers: [
    { name: "Direct", visitors: 2037 },
    { name: "Google", visitors: 1655, search: true },
    { name: "Bing", visitors: 165, search: true },
    { name: "DuckDuckGo", visitors: 82, search: true },
    { name: "GitHub", visitors: 81 },
    { name: "Brave Search", visitors: 62, search: true },
    { name: "X", visitors: 57 },
  ],
};
