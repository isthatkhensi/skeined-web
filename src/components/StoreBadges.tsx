import { APP_STORE_URL, isLaunched } from "../lib/links";
import { playStoreHref } from "../lib/storeLinks";
import { trackStoreClick } from "../lib/track";

/**
 * Official store badges. Apple's links straight to the listing (a pre-order
 * until launch, then the download). Google Play's listing only exists from
 * launch, so until then its badge is shown dimmed with the date instead of a
 * dead link.
 */
export default function StoreBadges({
  className = "",
  align,
  placement = "badges",
}: {
  className?: string;
  align?: "start" | "center" | "end";
  /** Where on the site these badges sit; sent with the store_click event. */
  placement?: string;
}) {
  const live = isLaunched();
  // market:// inside Instagram/Facebook on Android, https elsewhere.
  const playHref = playStoreHref();
  const playExternal = playHref.startsWith("http");
  const justify =
    align === "center" ? "justify-center" : align === "end" ? "justify-end" : align === "start" ? "justify-start" : "";
  return (
    <div className={`flex flex-wrap items-center gap-3 ${justify} ${className}`}>
      <a
        href={APP_STORE_URL}
        onClick={() => trackStoreClick("app_store", placement)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block transition hover:-translate-y-px hover:opacity-90"
        aria-label={live ? "Download on the App Store" : "Pre-order on the App Store"}
      >
        <img src="/badges/app-store.svg" alt="Download on the App Store" className="h-auto w-[150px] sm:w-[172px]" />
      </a>
      {live ? (
        <a
          href={playHref}
          onClick={() => trackStoreClick("google_play", placement)}
          {...(playExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="inline-block transition hover:-translate-y-px hover:opacity-90"
          aria-label="Get it on Google Play"
        >
          <img src="/badges/google-play.png" alt="Get it on Google Play" className="h-auto w-[150px] sm:w-[172px]" />
        </a>
      ) : (
        <span className="relative inline-block" aria-label="Google Play: out 1 December">
          <img src="/badges/google-play.png" alt="Get it on Google Play" className="h-auto w-[150px] opacity-50 sm:w-[172px]" />
          <span className="absolute -right-2 -top-2.5 rounded-full bg-clay px-2 py-0.5 text-[11px] font-bold text-ink shadow-sm">
            1/12
          </span>
        </span>
      )}
    </div>
  );
}
