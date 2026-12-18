"use client";

import Link from "next/link";
import { useState } from "react";
import { Orb } from "@/registry/orb/orb";
import { SiteHeader } from "../../orbs";
import { theme, type Mode } from "../../orbs-data";

const EMAIL = "email@yogesharc.com";

const UNDERLINE =
  "text-foreground underline decoration-foreground/25 decoration-[1.5px] underline-offset-[5px] transition-colors hover:decoration-foreground/60";

/**
 * The page after checkout: a short thank-you from Yogesh and how to reach him. Until Dodo
 * confirms the payment (`paid`), it says the payment is being confirmed instead of thanking.
 */
export function Thanks({ stars, paid }: { stars: number | null; paid: boolean }) {
  const [mode, setMode] = useState<Mode>("dark");
  return (
    <div data-mode={mode} className={`${theme(mode)} flex min-h-screen flex-col`}>
      <SiteHeader stars={stars} mode={mode} onMode={setMode} page="advertise" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-24 text-center">
        <Orb size={96} state="idle" variant="blink" />
        <div className="flex max-w-lg flex-col gap-3">
          <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
            {paid ? "Thank you for backing Thinking Orbs" : "Your payment is being confirmed"}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {paid ? "You’ll get an email when your logo is up." : "Once it goes through, you’ll get an email when your logo is up."}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Need anything? Email{" "}
            <a href={`mailto:${EMAIL}`} className={UNDERLINE}>
              {EMAIL}
            </a>{" "}
            or message{" "}
            <a href="https://x.com/yogesharc" target="_blank" rel="noopener" className={UNDERLINE}>
              @yogesharc
            </a>{" "}
            on X.
          </p>
          <p className="text-sm text-foreground">— Yogesh</p>
        </div>
        <Link href="/" className="text-sm text-muted-foreground underline decoration-foreground/25 decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-foreground hover:decoration-foreground/60">
          Back to Thinking Orbs
        </Link>
      </div>
    </div>
  );
}
