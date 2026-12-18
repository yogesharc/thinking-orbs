import DodoPayments from "dodopayments";

/** Server-only Dodo client. Test mode unless DODO_PAYMENTS_ENVIRONMENT says live_mode. */
export const dodo = () =>
  new DodoPayments({
    bearerToken: process.env.DODO_PAYMENTS_API_KEY,
    webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY,
    environment: process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode" ? "live_mode" : "test_mode",
  });

/** What checkout asks the sponsor for. Dodo has no file field, so the logo comes as a link. */
export const SPONSOR_FIELDS = [
  { key: "company_name", label: "Company name", field_type: "text", required: true },
  { key: "website", label: "Website", field_type: "url", required: true, placeholder: "https://" },
  { key: "logo_url", label: "Link to your logo (SVG or PNG)", field_type: "url", required: true, placeholder: "https://" },
] as const;
