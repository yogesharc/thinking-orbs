import { dodo } from "../../../dodo";

/** Events worth an email: a new sponsor to add, or one to take down. */
const SUBJECT = {
  "subscription.active": "New sponsor to add",
  "subscription.cancelled": "Sponsor cancelled: take down",
  "subscription.expired": "Sponsor expired: take down",
  "subscription.on_hold": "Sponsor payment on hold",
  "subscription.failed": "Sponsor subscription failed",
} as const;

/**
 * Dodo's webhook. Verifies the signature, then emails the details through Resend so the sponsor
 * can be added to (or removed from) app/sponsors.ts by hand. A failed email returns 500 so Dodo retries.
 */
export async function POST(req: Request) {
  const body = await req.text();
  // Outside the try: a missing key is our misconfiguration, a 500, not a bad signature.
  const client = dodo();
  let event;
  try {
    event = client.webhooks.unwrap(body, {
      headers: {
        "webhook-id": req.headers.get("webhook-id") ?? "",
        "webhook-signature": req.headers.get("webhook-signature") ?? "",
        "webhook-timestamp": req.headers.get("webhook-timestamp") ?? "",
      },
    });
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  if (
    event.type !== "subscription.active" &&
    event.type !== "subscription.cancelled" &&
    event.type !== "subscription.expired" &&
    event.type !== "subscription.on_hold" &&
    event.type !== "subscription.failed"
  )
    return Response.json({ received: true });

  const subject = SUBJECT[event.type];
  const sub = event.data;
  const fields = Object.fromEntries((sub.custom_field_responses ?? []).map((r) => [r.key, r.value]));
  const text = [
    `${subject}.`,
    "",
    `Company: ${fields.company_name ?? "-"}`,
    `Website: ${fields.website ?? "-"}`,
    `Logo: ${fields.logo_url ?? "-"}`,
    "",
    `Customer: ${sub.customer.name} <${sub.customer.email}>`,
    `Subscription: ${sub.subscription_id} (${sub.status})`,
    `Next billing: ${sub.next_billing_date}`,
    "",
    event.type === "subscription.active"
      ? "Add them to apps/web/app/sponsors.ts with the logo in public/sponsors/."
      : "Check the subscription in Dodo, and remove them from apps/web/app/sponsors.ts once it has ended.",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.SPONSOR_EMAIL_FROM || "Thinking Orbs <onboarding@resend.dev>",
      to: process.env.SPONSOR_EMAIL_TO,
      reply_to: sub.customer.email,
      subject: `${subject}: ${fields.company_name ?? sub.customer.name}`,
      text,
    }),
  });
  if (!res.ok) {
    console.error("Sponsor email failed", res.status, await res.text());
    return Response.json({ error: "Email failed" }, { status: 500 });
  }
  return Response.json({ received: true });
}
