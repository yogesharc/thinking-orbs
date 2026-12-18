"use client";

import { useState } from "react";
import { Orb } from "@/registry/orb/orb";
import { SiteHeader } from "../orbs";
import { theme, type Mode } from "../orbs-data";
import { PRICE, SLOTS, slotsLeft } from "../backers";
import { Traffic } from "./traffic-view";

/** Why checkout came back here, by Dodo's `status` or ours; a paid checkout goes to /advertise/thanks instead. */
const NOTES: Record<string, string> = {
  failed: "The payment didn't go through, so nothing was charged. You can try again below.",
  cancelled: "Checkout was cancelled. You can start again below.",
  expired: "Checkout expired before it went through. You can start again below.",
  left: "You left checkout. Your slot isn't booked; you can start again below.",
  sold_out: "The last slot just went. Check back soon.",
  unavailable: "Checkout couldn't start just now. Try again in a minute.",
};

/** Who the site's visitors are, as tags. */
const AUDIENCE: [string, string[]][] = [
  ["Who", ["Developers", "Designers"]],
  ["Building", ["Chat apps", "Coding agents", "Copilots"]],
  ["Good fit for", ["Dev tools", "AI infrastructure", "Design tools"]],
];

const PERKS: [string, string][] = [
  ["Placement", "Homepage, under the pitch"],
  ["On desktop", "In view the whole way down"],
  ["Link", "Straight to your site"],
  ["Slots", `${SLOTS} at most`],
  ["Billing", "Monthly, cancel any time"],
];

/** Label and value rows between hairlines, for scanning rather than reading. */
function Facts({ title, rows }: { title: string; rows: [string, React.ReactNode][] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium tracking-[-0.01em]">{title}</h2>
      <dl className="flex flex-col divide-y divide-foreground/10 border-y border-foreground/10">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3 py-2.5 text-sm">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="flex flex-wrap gap-1.5 text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const tags = (values: string[]) =>
  values.map((v) => (
    <span key={v} className="rounded-md bg-fill px-2 py-0.5">
      {v}
    </span>
  ));

/** The slots as a segmented bar across the card, taken ones filled, with the count under it. */
function Slots() {
  return (
    <div className="flex flex-col gap-2">
      <span className="flex gap-1" aria-hidden>
        {Array.from({ length: SLOTS }, (_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i < SLOTS - slotsLeft ? "bg-foreground/70" : "bg-foreground/10"}`} />
        ))}
      </span>
      <span className="text-sm text-muted-foreground">{slotsLeft ? `${slotsLeft} out of ${SLOTS} slots open` : `All ${SLOTS} slots taken`}</span>
    </div>
  );
}

/** The price, the slots, and Buy, or Sold out when the slots are gone. */
function Pricing() {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-foreground/[0.04] p-6 shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_12%,transparent)] light:bg-white light:shadow-[0_1px_2px_rgb(0_0_0/0.07),0_1px_1px_rgb(0_0_0/0.04)] light:ring-1 light:ring-foreground/12">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">Sponsor slot</span>
        <p className="flex items-baseline gap-1">
          <span className="text-[28px] leading-none font-medium tracking-[-0.03em] tabular-nums">${PRICE}</span>
          <span className="text-sm text-muted-foreground">/ month</span>
        </p>
      </div>
      <Slots />
      {slotsLeft ? (
        <form method="post" action="/advertise/checkout">
          <button type="submit" className="w-full rounded-lg bg-pink-600 py-2 text-sm font-medium text-white transition-colors hover:bg-pink-700">
            Buy a slot
          </button>
        </form>
      ) : (
        <p className="rounded-lg bg-fill py-2 text-center text-sm text-muted-foreground">Sold out</p>
      )}
      <p className="text-xs text-muted-foreground">{slotsLeft ? "Cancel anytime · Live within a day" : "Opens when a sponsor leaves"}</p>
    </div>
  );
}

/** A small copy of the homepage's pitch with a logo in the sponsor spot, to show where it goes. */
function Preview() {
  return (
    <div aria-hidden className="flex flex-col gap-4 rounded-2xl p-6 shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_12%,transparent)] light:ring-1 light:ring-foreground/12">
      <div className="flex items-center gap-2 text-sm">
        <Orb size={20} />
        Thinking Orbs
      </div>
      <div className="flex flex-col gap-2">
        <span className="h-2 w-48 rounded-full bg-foreground/10" />
        <span className="h-2 w-36 rounded-full bg-foreground/10" />
        <span className="mt-2 h-8 w-full rounded-lg ring-1 ring-foreground/12" />
      </div>
      <div className="flex flex-col rounded-2xl bg-foreground/[0.04] shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_8%,transparent)] light:bg-white light:ring-1 light:ring-foreground/12">
        <span className="px-4 pt-3 pb-3 text-xs text-muted-foreground">Thinking Orbs is supported by these incredible sponsors.</span>
        <span className="flex min-h-20 items-center justify-center rounded-2xl bg-foreground/[0.06] shadow-[0_0_0_0.5px_color-mix(in_oklab,var(--foreground)_12%,transparent)] light:bg-fill">
          <span className="flex items-center gap-2 rounded-lg bg-pink-500/10 px-3 py-1.5 text-xs text-pink-500 ring-1 ring-pink-500/30 light:text-pink-600">
            <span className="size-3 rounded-[3px] bg-current" />
            Your logo
          </span>
        </span>
      </div>
    </div>
  );
}

/** /advertise: who visits, what a slot gets you, and the checkout. */
export function Advertise({ stars, status }: { stars: number | null; status?: string }) {
  const [mode, setMode] = useState<Mode>("dark");
  const note = status ? NOTES[status] : undefined;

  return (
    <div data-mode={mode} className={`${theme(mode)} flex min-h-screen flex-col`}>
      <SiteHeader stars={stars} mode={mode} onMode={setMode} page="advertise" />
      <div className="mx-auto grid w-full max-w-5xl gap-12 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-10">
          {note && (
            <p role="status" className="rounded-xl bg-fill px-4 py-3 text-sm text-foreground">
              {note}
            </p>
          )}
          <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em]">
            Advertise
            <span className="block text-muted-foreground">on Thinking Orbs</span>
          </h1>
          <Facts title="Audience" rows={AUDIENCE.map(([label, values]) => [label, tags(values)])} />
          <Traffic />
          <Facts title="What you get" rows={PERKS} />
          <Preview />
        </div>
        <div className="lg:sticky lg:top-24">
          <Pricing />
        </div>
      </div>
    </div>
  );
}
