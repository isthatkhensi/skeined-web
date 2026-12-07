import { useEffect, useMemo, useState } from "react";
import { APP_STORE_URL, isLaunched } from "../lib/links";
import { isAndroid, isIOS, playStoreHref } from "../lib/storeLinks";
import { trackStoreClick, trackStoreClickThen, type Store } from "../lib/track";

/**
 * One link for ads and bios: iPhone/iPad → App Store, Android → Google Play
 * (from launch), anything else → the homepage download section. Carries the
 * ad's utm_* tags through to Google Play as an install referrer.
 *
 * Inside Instagram / Facebook on Android the Play link is a market:// link so
 * the Play Store app opens instead of Play's web page (see lib/storeLinks).
 * If the automatic hand-off is blocked, the page shows one big store button —
 * a tap always works — rather than sending people back to the homepage.
 */
export default function Download() {
  const { store, href, placement } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .filter((k) => params.get(k))
      .map((k) => `${k}=${params.get(k)}`)
      .join("&");
    const placement = `redirect${params.get("utm_content") ? `:${params.get("utm_content")}` : ""}`;
    if (isIOS()) return { store: "app_store" as Store, href: APP_STORE_URL, placement };
    if (isAndroid() && isLaunched())
      return { store: "google_play" as Store, href: playStoreHref(utm || undefined), placement };
    return { store: null, href: "/#download", placement };
  }, []);

  const [showButton, setShowButton] = useState(store === null);

  useEffect(() => {
    // Ads and bios land here, so this is where most store-bound traffic passes.
    // Count it before leaving: wait (briefly) for GA4/Pixel to actually send,
    // otherwise the redirect discards their queued hits.
    const go = () => window.location.replace(href);
    if (store) trackStoreClickThen(store, placement, go);
    else go();
    // Still here after a moment → the hand-off was blocked; offer a tap.
    const id = window.setTimeout(() => setShowButton(true), 1200);
    return () => window.clearTimeout(id);
  }, [store, href, placement]);

  const label = store === "app_store" ? "Open the App Store" : store === "google_play" ? "Open Google Play" : "Get the app";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="text-[15px] text-muted">Taking you to Skeined…</p>
      {showButton && (
        <a
          href={href}
          onClick={() => store && trackStoreClick(store, `${placement}:tap`)}
          className="rounded-full bg-clay px-8 py-4 text-[16px] font-bold text-ink shadow-sm transition hover:opacity-90"
        >
          {label}
        </a>
      )}
    </main>
  );
}
