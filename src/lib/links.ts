// Central place for external links / contact points.
export const APP_STORE_URL = "https://apps.apple.com/app/skeined/id6787646718";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.malhq.skeined";
export const APP_DEEP_LINK = "skeined://"; // custom URL scheme handled by the app

export const SUPPORT_EMAIL = "support@skeined.com";

/**
 * Public launch: Tue 1 December 2026, 07:00 SAST. Before this moment the
 * iPhone listing is a pre-order and the Google Play listing does not exist yet
 * (its URL 404s), so the Play badge renders as "Out 1/12" with no link.
 * After it, everything flips by itself — no deploy needed on launch morning.
 */
export const LAUNCH_AT = new Date("2026-12-01T07:00:00+02:00");
export const isLaunched = (now: Date = new Date()) => now >= LAUNCH_AT;

export const ANDROID_AVAILABLE = isLaunched();

/** Where /beta sends people to sign up as an Android tester. */
export const BETA_FORM_URL = "https://forms.gle/jHFBz9c6WbyjKYS67";
