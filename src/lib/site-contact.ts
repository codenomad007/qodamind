/** Public inboxes — shown on the contact page; forms notify all addresses via FormSubmit */
export const CONTACT_EMAILS = [
  "connect@qodamind.com",
] as const;

/** Primary address (e.g. mailto defaults); prefer CONTACT_EMAILS for display */
export const CONTACT_EMAIL = CONTACT_EMAILS[0];

/** Shown in footer and contact strips (update when you publish a studio address) */
export const CONTACT_LOCATION = "Pune · Bengaluru · Mumbai · remote";

/** Optional social URLs — leave empty to hide in the footer */
export const SOCIAL_LINKEDIN = "";
export const SOCIAL_X = "";

/**
 * FormSubmit.co AJAX endpoints — one per inbox so each recipient gets the submission
 * (activate FormSubmit once per address from the first email they receive).
 */
export const FORMSUBMIT_AJAX_URLS = CONTACT_EMAILS.map(
  (email) => `https://formsubmit.co/ajax/${encodeURIComponent(email)}`,
);

/** Classic form POST (progressive enhancement) — primary inbox only */
export const FORMSUBMIT_FORM_ACTION = `https://formsubmit.co/${encodeURIComponent(CONTACT_EMAILS[0])}`;
