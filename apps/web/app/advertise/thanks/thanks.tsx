"use client";

import Link from "next/link";
import { useState } from "react";
import { Orb } from "@/registry/orb/orb";
import { SiteHeader } from "../../orbs";
import { theme, type Mode } from "../../orbs-data";

/** The page after a paid checkout. */
export function Thanks({ stars }: { stars: number | null }) {
  const [mode, setMode] = useState<Mode>("dark");
  return (
    <div data-mode={mode} className={`${theme(mode)} flex min-h-screen flex-col`}>
      <SiteHeader stars={stars} mode={mode} onMode={setMode} page="advertise" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-24 text-center">
        <Orb size={96} state="idle" variant="blink" />
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em]">Thanks, your slot is booked</h1>
          <p className="text-sm text-muted-foreground">Your logo goes live within a day, and you&apos;ll get an email when it&apos;s up.</p>
        </div>
        <Link
          href="/"
          className="text-sm text-muted-foreground underline decoration-foreground/25 decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-foreground hover:decoration-foreground/60"
        >
          Back to Thinking Orbs
        </Link>
      </div>
    </div>
  );
}
