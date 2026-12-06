/**
 * GA4 event for "someone headed to a store to get the app".
 *
 * This is the website's real goal, so it's marked as a key event in GA4
 * (Admin → Events → store_click). Without it GA4 shows visits but never
 * whether a visit turned into a download attempt.
 *
 * `placement` says where the click came from (hero, footer, download-cta,
 * redirect) so we can see which part of the page does the work.
 *
 * Uses the beacon transport so the hit still goes out when the click
 * navigates away. The same click is sent to the Meta Pixel as a "Lead" so
 * Meta ads can be judged (and optimised) on store clicks, not just link
 * clicks. Both no-op when their script is absent (staging, localhost).
 */
export type Store = "app_store" | "google_play";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown };
  }
}

export function trackStoreClick(store: Store, placement: string, onSent?: () => void) {
  window.gtag?.("event", "store_click", {
    store,
    placement,
    transport_type: "beacon",
    ...(onSent ? { event_callback: onSent } : {}),
  });
  window.fbq?.("track", "Lead", { content_name: store, content_category: placement });
}

/**
 * Track a store hand-off, then navigate — but only once the hit has actually
 * left the page.
 *
 * The redirect pages (/download, /get) navigate the moment they mount. gtag.js
 * and the Pixel load async, so at that moment they are usually still stubs
 * that only *queue* events; navigating away throws the queue away. That is why
 * GA4 showed ~0s engagement and 0 store_click key events for the launch ads
 * (1–5 Dec) even though people were reaching the stores.
 *
 * So: wait for GA4's event_callback (fires once the hit is sent) and for the
 * Pixel script to have loaded and flushed its queue, capped at `maxWaitMs` so a
 * blocked tracker never stops anyone getting to the store.
 */
export function trackStoreClickThen(
  store: Store,
  placement: string,
  go: () => void,
  maxWaitMs = 900,
) {
  let done = false;
  let gaSent = !window.gtag;
  const finish = () => {
    if (done) return;
    done = true;
    window.clearInterval(poll);
    window.clearTimeout(cap);
    go();
  };
  const pixelReady = () => !window.fbq || Boolean(window.fbq.callMethod);
  const check = () => gaSent && pixelReady() && finish();

  trackStoreClick(store, placement, () => {
    gaSent = true;
    check();
  });
  const poll = window.setInterval(check, 50);
  const cap = window.setTimeout(finish, maxWaitMs);
  check();
}
