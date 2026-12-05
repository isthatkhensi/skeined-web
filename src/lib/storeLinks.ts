import { PLAY_STORE_URL } from "./links";

/**
 * Store links that survive in-app browsers.
 *
 * Most ad traffic arrives inside Instagram / Facebook / Threads' built-in
 * browser (an Android WebView). Sending that browser to
 * https://play.google.com/... loads Google Play's *web page* inside the ad
 * app — no Play Store app, often a Google sign-in wall before "Install".
 * In the launch A/B (1–5 Dec) ~150 Android visitors were handed to Play this
 * way and Play Console recorded ~1 install.
 *
 * Meta's in-app browsers hand `market://` links to the Play Store app, so on
 * Android inside those apps we use that; everywhere else (Chrome, Samsung
 * Internet) the https link already opens the Play Store app.
 */
const PLAY_PACKAGE = "com.malhq.skeined";

const ua = () => (typeof navigator === "undefined" ? "" : navigator.userAgent || "");

export const isAndroid = (s: string = ua()) => /Android/i.test(s);

export const isIOS = (s: string = ua()) =>
  /iPhone|iPad|iPod/i.test(s) ||
  (/Macintosh/.test(s) && typeof document !== "undefined" && "ontouchend" in document);

/** Instagram, Facebook, Messenger, Threads, or any other Android WebView. */
export const isInAppBrowser = (s: string = ua()) =>
  /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Barcelona|Threads|; wv\)/i.test(s);

/**
 * The Google Play link to use on this device. `referrer` is the url-encoded
 * install referrer (utm_* pairs) so Play Console can attribute the install.
 */
export function playStoreHref(referrer?: string, s: string = ua()): string {
  const ref = referrer ? `&referrer=${encodeURIComponent(referrer)}` : "";
  if (isAndroid(s) && isInAppBrowser(s)) return `market://details?id=${PLAY_PACKAGE}${ref}`;
  return `${PLAY_STORE_URL}${ref}`;
}
