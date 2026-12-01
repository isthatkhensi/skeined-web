/**
 * GA4 event for "someone headed to a store to get the app".
 *
 * This is the website's real goal, so it's marked as a key event in GA4
 * (Admin → Events → store_click). Without it GA4 shows visits but never
 * whether a visit turned into a download attempt.
 *
 * `placement` says where the click came from (hero, footer, download-cta,
 * launch-sticker, redirect) so we can see which part of the page does the work.
 *
 * Uses the beacon transport so the hit still goes out when the click
 * navigates away. The same click is sent to the Meta Pixel as a "Lead" so
 * Meta ads can be judged (and optimised) on store clicks, not just link
 * clicks. Both no-op when their script is absent (staging, localhost).
 */
export type Store = "app_store" | "google_play";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackStoreClick(store: Store, placement: string) {
  window.gtag?.("event", "store_click", {
    store,
    placement,
    transport_type: "beacon",
  });
  window.fbq?.("track", "Lead", { content_name: store, content_category: placement });
}
