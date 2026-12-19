export const BRAND_NAME = "Clove OS";
export const SITE_TITLE = `${BRAND_NAME} | Agents improve where they’re trained`;
export const SITE_DESCRIPTION =
  "Clove OS turns your workflow into a training environment that scores every attempt, trains a small open-weight model against it, tunes the harness, and serves it. You keep the weights and the environment.";

export const BOOKING_URL = "https://cal.com/aniruddh-sharma-rygvji/30min";

// The inference API and developer portal are served by the product deployment.
export const PRODUCT_ORIGIN = "https://sova-native.vercel.app";

/**
 * Public contact email for mailto links (careers, about, footer).
 * Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local or Vercel to show an email link.
 * The contact form separately delivers via Resend to
 * CONTACT_TO_EMAIL (server-side only).
 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "ani@cloveos.com";

export const CONTACT_MAILTO = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "";
