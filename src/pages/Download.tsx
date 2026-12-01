import { useEffect } from "react";
import { APP_STORE_URL, PLAY_STORE_URL, isLaunched } from "../lib/links";
import { trackStoreClick } from "../lib/track";

/**
 * One link for ads and bios: iPhone/iPad → App Store, Android → Google Play
 * (from launch), anything else → the homepage download section. Carries the
 * ad's utm_* tags through to Google Play as an install referrer.
 */
export default function Download() {
  useEffect(() => {
    const ua = navigator.userAgent || "";
    const params = new URLSearchParams(window.location.search);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document);
    const isAndroid = /Android/i.test(ua);
    let dest = "/#download";
    if (isIOS) dest = APP_STORE_URL;
    else if (isAndroid && isLaunched()) {
      const ref = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
        .filter((k) => params.get(k))
        .map((k) => `${k}=${params.get(k)}`)
        .join("&");
      dest = ref ? `${PLAY_STORE_URL}&referrer=${encodeURIComponent(ref)}` : PLAY_STORE_URL;
    }
    // Ads and bios land here, so this is where most store-bound traffic passes.
    // Count it before leaving; the beacon survives the redirect.
    const placement = `redirect${params.get("utm_content") ? `:${params.get("utm_content")}` : ""}`;
    if (isIOS) trackStoreClick("app_store", placement);
    else if (dest !== "/#download") trackStoreClick("google_play", placement);
    window.location.replace(dest);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-[15px] text-muted">Taking you to Skeined…</p>
      <a href="/#download" className="text-sm font-semibold text-clay-ink underline">
        Tap here if nothing happens
      </a>
    </main>
  );
}
