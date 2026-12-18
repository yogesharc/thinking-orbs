"use client";

import { useState } from "react";
import { Orb } from "@/registry/orb/orb";
import { SiteHeader } from "../orbs";
import { theme, type Mode } from "../orbs-data";
import { PRICE, SLOTS, slotsLeft, sponsors } from "../sponsors";

const compact = (n: number) => Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

/** What checkout's return says, by Dodo's `status` or ours. Anything else shows nothing. */
const NOTES: Record<string, { tone: "ok" | "off"; text: string }> = {
  active: { tone: "ok", text: "Thanks, your slot is booked. Your logo goes live within a day, and you'll get an email when it's up." },
  succeeded: { tone: "ok", text: "Thanks, your slot is booked. Your logo goes live within a day, and you'll get an email when it's up." },
  failed: { tone: "off", text: "The payment didn't go through, so nothing was charged. You can try again below." },
  cancelled: { tone: "off", text: "Checkout was cancelled. You can start again below." },
  left: { tone: "off", text: "You left checkout. Your slot isn't booked; you can start again below." },
  sold_out: { tone: "off", text: "The last slot just went. Check back soon." },
  unavailable: { tone: "off", text: "Checkout couldn't start just now. Try again in a minute." },
};

/**
 * The site's traffic, from Vercel Analytics over the last 30 days; update by hand. Vercel counts a
 * visitor once a day, so these aren't unique people: say "visitors", never "unique".
 */
const TRAFFIC = [
  { value: "~4K", label: "visitors a month" },
  { value: "~6K", label: "page views a month" },
  { value: "88%", label: "on desktop" },
];
const AUDIENCE = "Most visitors come from the US, India and Europe, and about half find the site through search. Weekly visitors are up about 55% since mid-November.";

const PERKS = [
  "Your logo on the homepage, under the pitch. On desktop it stays in view the whole way down the page.",
  "A direct link to your site.",
  `${SLOTS} sponsors at most, so yours never gets lost in a wall of logos.`,
  "Billed monthly. Cancel any time.",
];

/** The slots as a row of dots: filled for taken, an outline for free. */
function Slots() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <span className="flex gap-1.5" aria-hidden>
        {Array.from({ length: SLOTS }, (_, i) => (
          <span key={i} className={`size-2.5 rounded-full ${i < SLOTS - slotsLeft ? "bg-foreground" : "ring-1 ring-foreground/30 ring-inset"}`} />
        ))}
      </span>
      <span>{slotsLeft ? `${slotsLeft} out of ${SLOTS} slots open` : `All ${SLOTS} slots taken`}</span>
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
          <button type="submit" className="w-full rounded-lg bg-foreground py-2 text-sm font-medium text-background transition-opacity hover:opacity-85">
            Buy a slot
          </button>
        </form>
      ) : (
        <p className="rounded-lg bg-fill py-2 text-center text-sm text-muted-foreground">Sold out</p>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {slotsLeft
          ? "Checkout asks for your company name, website and a link to your logo. It goes live within a day."
          : "Slots open up when a sponsor leaves. Check back soon."}
      </p>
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
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">Thinking Orbs is supported by these incredible sponsors.</span>
        <span className="flex items-center gap-2 self-start rounded-lg bg-pink-500/10 px-3 py-1.5 text-xs text-pink-500 ring-1 ring-pink-500/30 light:text-pink-600">
          <span className="size-3 rounded-[3px] bg-current" />
          Your logo
        </span>
      </div>
    </div>
  );
}

/** /advertise: who visits, what a slot gets you, and the checkout. */
export function Advertise({ stars, installs, status }: { stars: number | null; installs: number | null; status?: string }) {
  const [mode, setMode] = useState<Mode>("dark");
  const note = status ? NOTES[status] : undefined;
  const stats = [
    ...TRAFFIC,
    installs != null && { value: compact(installs), label: "npm installs" },
    stars != null && { value: compact(stars), label: "GitHub stars" },
  ].filter(Boolean) as { value: string; label: string }[];

  return (
    <div data-mode={mode} className={`${theme(mode)} flex min-h-screen flex-col`}>
      <SiteHeader stars={stars} mode={mode} onMode={setMode} page="advertise" />
      <div className="mx-auto grid w-full max-w-5xl gap-12 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-10">
          {note && (
            <p role="status" className={`rounded-xl px-4 py-3 text-sm ${note.tone === "ok" ? "bg-emerald-500/10 text-emerald-400 light:text-emerald-700" : "bg-fill text-foreground"}`}>
              {note.text}
            </p>
          )}
          <div className="flex flex-col gap-3">
            <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em]">
              Advertise
              <span className="block text-muted-foreground">on Thinking Orbs</span>
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              Thinking Orbs is where developers and designers come for AI status indicators: the orbs that show an agent working, thinking or
              searching. They&apos;re building chat apps, coding agents and copilots, a good crowd for dev tools, AI infrastructure and design
              tools.
            </p>
          </div>
          <dl className="grid max-w-lg grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
                <dd className="text-xl font-medium tracking-[-0.02em] tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="-mt-6 flex flex-col gap-1.5">
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{AUDIENCE}</p>
            <p className="text-xs text-muted-foreground">Traffic from Vercel Analytics, last 30 days.</p>
          </div>
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-medium tracking-[-0.01em]">What you get</h2>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              {PERKS.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
                  {p}
                </li>
              ))}
            </ul>
          </section>
          <Preview />
          {sponsors.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-sm font-medium tracking-[-0.01em]">Sponsored by</h2>
              <p className="text-sm text-muted-foreground">
                {sponsors.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && ", "}
                    <a href={s.url} target="_blank" rel="sponsored noopener" className="text-foreground hover:underline">
                      {s.name}
                    </a>
                  </span>
                ))}
              </p>
            </section>
          )}
        </div>
        <div className="lg:sticky lg:top-24">
          <Pricing />
        </div>
      </div>
    </div>
  );
}
