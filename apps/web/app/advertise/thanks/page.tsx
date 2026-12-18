import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { stars } from "../../stars";
import { Thanks } from "./thanks";
import "@/components/page.css";

export const metadata: Metadata = { title: "Thanks - Thinking Orbs", robots: { index: false } };

/** Dodo's statuses for a payment that didn't go through: those go back to /advertise, which says so. */
const FAILED = ["failed", "cancelled", "expired"];

/** Where Dodo sends a buyer after checkout, with its `status`. */
export default async function Page({ searchParams }: PageProps<"/advertise/thanks">) {
  const { status } = await searchParams;
  if (typeof status === "string" && FAILED.includes(status)) redirect(`/advertise?status=${status}`);
  return (
    <main className="flex flex-1 flex-col">
      <Thanks stars={await stars()} />
    </main>
  );
}
