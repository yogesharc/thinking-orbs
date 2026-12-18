"use client";

import { TRAFFIC } from "./traffic";

const full = (n: number) => n.toLocaleString("en");
const compact = (n: number) => Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
const share = (n: number) => `${((n / TRAFFIC.visitors) * 100).toFixed(1)}% of visitors`;

/** The hover and focus readout over a row or column: the value leads. */
function Tip({ value, label }: { value: string; label: string }) {
  return (
    <span className="pointer-events-none absolute -top-9 right-0 z-10 hidden rounded-lg bg-fill px-2.5 py-1.5 text-xs whitespace-nowrap shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_12%,transparent)] group-hover:block group-focus-visible:block">
      <span className="font-medium text-foreground">{value}</span> <span className="text-muted-foreground">{label}</span>
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 px-3 py-3 first:pl-0 sm:px-4">
      <dt className="text-sm whitespace-nowrap text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-medium tracking-[-0.02em]">{value}</dd>
    </div>
  );
}

/** Visitors per week as columns, the latest picked out, each value on its cap. */
function Weeks() {
  const { weeks } = TRAFFIC;
  const max = Math.max(...weeks.map((w) => w.visitors));
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-medium">Visitors per week</h3>
      <ul className="grid grid-cols-4 gap-2">
        {weeks.map((w, i) => {
          const before = weeks[i - 1]?.visitors;
          return (
            <li
              key={w.week}
              tabIndex={0}
              aria-label={`Week of ${w.week}: ${full(w.visitors)} visitors`}
              className="group relative flex flex-col items-center gap-1.5 rounded-lg pt-1 outline-none focus-visible:ring-1 focus-visible:ring-foreground/30"
            >
              <span className="text-xs text-muted-foreground tabular-nums">{full(w.visitors)}</span>
              <span className="flex h-16 items-end self-stretch justify-center border-b border-foreground/10">
                <span
                  className={`block w-6 rounded-t-[4px] transition-opacity group-hover:opacity-80 ${i === weeks.length - 1 ? "bg-foreground/70" : "bg-foreground/25"}`}
                  style={{ height: `${(w.visitors / max) * 100}%` }}
                />
              </span>
              <span className="text-xs text-muted-foreground">{w.week}</span>
              {before && <Tip value={`${w.visitors > before ? "+" : ""}${Math.round((w.visitors / before - 1) * 100)}%`} label="on the week before" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type Row = { name: string; visitors: number; search?: boolean };

/** A ranked list: name, a bar from one baseline, the count. Hover or focus a row for its share of visitors. */
function Bars({ title, sub, rows, color, children }: { title: string; sub?: React.ReactNode; rows: Row[]; color: (row: Row) => string; children?: React.ReactNode }) {
  const max = Math.max(...rows.map((r) => r.visitors));
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium">{title}</h3>
          {sub}
        </div>
        <span className="text-xs text-muted-foreground">Visitors</span>
      </div>
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li
            key={r.name}
            tabIndex={0}
            aria-label={`${r.name}: ${full(r.visitors)} visitors`}
            className="group relative grid h-7 grid-cols-[minmax(0,8rem)_minmax(0,1fr)_3rem] items-center gap-3 rounded-md text-sm outline-none hover:bg-foreground/[0.04] focus-visible:ring-1 focus-visible:ring-foreground/30"
          >
            <span className="truncate text-muted-foreground">{r.name}</span>
            <span className="block h-2.5">
              <span className={`block h-full rounded-r-[4px] transition-opacity group-hover:opacity-80 ${color(r)}`} style={{ width: `${(r.visitors / max) * 100}%` }} />
            </span>
            <span className="text-right text-foreground tabular-nums">{full(r.visitors)}</span>
            <Tip value={share(r.visitors)} label={r.name} />
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

/** /advertise's traffic, laid out like an analytics view: the headline numbers, the weekly trend, then where visitors come from. */
export function Traffic() {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-foreground/[0.04] p-6 shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_12%,transparent)] light:bg-white light:shadow-[0_1px_2px_rgb(0_0_0/0.07),0_1px_1px_rgb(0_0_0/0.04)] light:ring-1 light:ring-foreground/12">
      <dl className="grid grid-cols-3 divide-x divide-foreground/10">
        <Stat label="Visitors" value={compact(TRAFFIC.visitors)} />
        <Stat label="Page views" value={TRAFFIC.pageViews} />
        <Stat label="Desktop" value={TRAFFIC.desktop} />
      </dl>
      <Weeks />
      <Bars title="Countries" rows={TRAFFIC.countries} color={() => "bg-foreground/70"}>
        <p className="text-xs text-muted-foreground">+ {full(TRAFFIC.otherCountries)} from other countries</p>
      </Bars>
      <Bars
        title="Referrers"
        sub={
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>About half of visitors come from search.</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-3 rounded-[2px] bg-pink-500 light:bg-pink-600" />
              Search
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-3 rounded-[2px] bg-foreground/40 light:bg-foreground/35" />
              Other
            </span>
          </p>
        }
        rows={TRAFFIC.referrers}
        color={(r) => (r.search ? "bg-pink-500 light:bg-pink-600" : "bg-foreground/40 light:bg-foreground/35")}
      />
      <p className="text-xs text-muted-foreground">Vercel Analytics, last 30 days</p>
    </section>
  );
}
