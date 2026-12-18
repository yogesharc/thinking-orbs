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
    <div className="flex flex-col gap-1 rounded-xl px-3 py-3 ring-1 ring-foreground/10 sm:px-4">
      <dt className="text-sm whitespace-nowrap text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-medium tracking-[-0.02em]">{value}</dd>
    </div>
  );
}

type Row = { name: string; visitors: number };

/** A ranked list: name, a bar from one baseline, the count. Hover or focus a row for its share of visitors. */
function Bars({ title, rows, children }: { title: string; rows: Row[]; children?: React.ReactNode }) {
  const max = Math.max(...rows.map((r) => r.visitors));
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex items-end justify-between gap-4">
        <h3 className="text-sm font-medium">{title}</h3>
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
              <span className="block h-full rounded-[4px] bg-foreground/70 transition-opacity group-hover:opacity-80" style={{ width: `${(r.visitors / max) * 100}%` }} />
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

/** /advertise's traffic, laid out like an analytics view: the headline numbers, then which countries visitors come from. */
export function Traffic() {
  return (
    <section className="flex flex-col gap-6">
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat label="Visitors" value={compact(TRAFFIC.visitors)} />
        <Stat label="Page views" value={TRAFFIC.pageViews} />
        <Stat label="Desktop" value={TRAFFIC.desktop} />
      </dl>
      <Bars title="Countries" rows={TRAFFIC.countries}>
        <p className="text-xs text-muted-foreground">+ {full(TRAFFIC.otherCountries)} from other countries</p>
      </Bars>
      <p className="text-xs text-muted-foreground">Vercel Analytics, last 30 days</p>
    </section>
  );
}
