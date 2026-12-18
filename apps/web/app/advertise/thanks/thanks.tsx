"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Orb } from "@/registry/orb/orb";
import { SiteHeader } from "../../orbs";
import { theme, type Mode } from "../../orbs-data";

const EMAIL = "email@yogesharc.com";

const UNDERLINE =
  "text-foreground underline decoration-foreground/25 decoration-[1.5px] underline-offset-[5px] transition-colors hover:decoration-foreground/60";

/**
 * The page after checkout: a short thank-you and how to reach Yogesh. Until Dodo
 * confirms the payment (`paid`), it says the payment is being confirmed instead of thanking, and with a
 * subscription to look up (`recheck`) asks again every few seconds until it settles.
 */
export function Thanks({ stars, paid, recheck }: { stars: number | null; paid: boolean; recheck: boolean }) {
  const [mode, setMode] = useState<Mode>("dark");
  const router = useRouter();
  useEffect(() => {
    if (paid || !recheck) return;
    let tries = 0;
    const id = setInterval(() => {
      if (++tries > 40) clearInterval(id);
      else router.refresh();
    }, 3000);
    return () => clearInterval(id);
  }, [paid, recheck, router]);
  return (
    <div data-mode={mode} className={`${theme(mode)} flex min-h-screen flex-col`}>
      <SiteHeader stars={stars} mode={mode} onMode={setMode} page="advertise" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-24 text-center">
        <Orb size={96} state="idle" variant="blink" />
        <div className="flex max-w-2xl flex-col gap-3">
          <h1 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
            {paid ? "Thank you for backing Thinking Orbs" : "Your payment is being confirmed"}
          </h1>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            {paid ? "You’ll get an email when your logo is up." : "Once it goes through, you’ll get an email when your logo is up."} Questions?{" "}
            <a href={`mailto:${EMAIL}`} className={UNDERLINE}>
              {EMAIL}
            </a>{" "}
            or{" "}
            <a href="https://x.com/yogesharc" target="_blank" rel="noopener" className={UNDERLINE}>
              @yogesharc
            </a>{" "}
            on X.
          </p>
        </div>
        <Link href="/" className="text-sm text-muted-foreground underline decoration-foreground/25 decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-foreground hover:decoration-foreground/60">
          Back to Thinking Orbs
        </Link>
      </div>
    </div>
  );
}
