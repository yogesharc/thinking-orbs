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
 * The page after checkout: a thank-you from Yogesh, what happens next, and how to reach him. Until Dodo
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
          {paid ? (
            <>
              <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-balance">Thank you for backing Thinking Orbs</h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                It genuinely means a lot. Sponsors like you are what keep the orbs free and open source for everyone building AI interfaces.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                I&apos;ll take your logo from your website. It goes live within a day, and you&apos;ll get an email when it&apos;s up.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-balance">Your payment is being confirmed</h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                It can take a minute. Once it goes through, I&apos;ll take your logo from your website, and you&apos;ll get an email when it&apos;s up.
              </p>
            </>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground">
            Need a hand, or want to change your logo or link? Email me at{" "}
            <a href={`mailto:${EMAIL}`} className={UNDERLINE}>
              {EMAIL}
            </a>{" "}
            or message me on X at{" "}
            <a href="https://x.com/yogesharc" target="_blank" rel="noopener" className={UNDERLINE}>
              @yogesharc
            </a>
            .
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
