import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { dodo } from "../../dodo";
import { stars } from "../../stars";
import { Thanks } from "./thanks";
import "@/components/page.css";

export const metadata: Metadata = { title: "Thanks - Thinking Orbs", robots: { index: false } };

/** Dodo's statuses for a payment that didn't go through: those go back to /advertise, which says so. */
const FAILED = ["failed", "cancelled", "expired"];

/** The subscription's status as Dodo has it, or null when there's none or Dodo can't be asked. */
async function verified(id: unknown) {
  if (typeof id !== "string" || !id) return null;
  try {
    return (await dodo().subscriptions.retrieve(id)).status;
  } catch {
    return null;
  }
}

/**
 * Where Dodo sends a buyer after checkout, with `status` and `subscription_id`. The query string can be
 * typed by anyone, so the thank-you only shows once Dodo says the subscription is active.
 */
export default async function Page({ searchParams }: PageProps<"/advertise/thanks">) {
  const { subscription_id, status: returned } = await searchParams;
  // A checkout that expires or fails can come back with no subscription to look up; only then is the
  // returned status trusted, and only to send the buyer back.
  const status = (await verified(subscription_id)) ?? (typeof returned === "string" && FAILED.includes(returned) ? returned : null);
  if (status && FAILED.includes(status)) redirect(`/advertise?status=${status}`);
  return (
    <main className="flex flex-1 flex-col">
      <Thanks stars={await stars()} paid={status === "active"} recheck={typeof subscription_id === "string" && !!subscription_id} />
    </main>
  );
}
