import type { NextRequest } from "next/server";
import { dodo, SPONSOR_FIELDS } from "../../dodo";
import { slotsLeft } from "../../backers";

/** The Buy button's form posts here: a fresh Dodo checkout session for the sponsor subscription, then off to it. */
export async function POST(req: NextRequest) {
  const back = (status: string) => Response.redirect(new URL(`/advertise?status=${status}`, req.nextUrl.origin), 303);
  const product = process.env.DODO_PAYMENTS_PRODUCT_ID;
  if (!slotsLeft) return back("sold_out");
  if (!product || !process.env.DODO_PAYMENTS_API_KEY) return back("unavailable");
  try {
    const session = await dodo().checkoutSessions.create({
      product_cart: [{ product_id: product, quantity: 1 }],
      custom_fields: [...SPONSOR_FIELDS],
      return_url: new URL("/advertise/thanks", req.nextUrl.origin).toString(),
      // Without it Dodo hides checkout's back button.
      cancel_url: new URL("/advertise?status=left", req.nextUrl.origin).toString(),
    });
    if (!session.checkout_url) return back("unavailable");
    return Response.redirect(session.checkout_url, 303);
  } catch (e) {
    console.error("Dodo checkout failed", e);
    return back("unavailable");
  }
}
