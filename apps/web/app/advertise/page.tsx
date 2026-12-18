import type { Metadata } from "next";
import { installs, stars } from "../stars";
import { Advertise } from "./advertise";
import "@/components/page.css";

const title = "Advertise - Thinking Orbs";
const description = "Put your logo on Thinking Orbs, in front of the developers and designers building AI interfaces.";
// Setting openGraph here drops the root's opengraph-image, so name it again.
const images = ["/opengraph-image"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/advertise" },
  openGraph: { title, description, url: "/advertise", siteName: "Thinking Orbs", type: "website", images },
  twitter: { card: "summary_large_image", title, description, creator: "@yogesharc", images },
};

/** Where companies buy a sponsor slot. Checkout comes back here with Dodo's `status`, or ours when it couldn't start. */
export default async function Page({ searchParams }: PageProps<"/advertise">) {
  const { status } = await searchParams;
  return (
    <main className="flex flex-1 flex-col">
      <Advertise stars={await stars()} installs={await installs()} status={typeof status === "string" ? status : undefined} />
    </main>
  );
}
