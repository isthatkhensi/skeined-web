import { APP_STORE_URL, PLAY_STORE_URL, isLaunched } from "../lib/links";

/**
 * Official store badges. Apple's links straight to the listing (a pre-order
 * until launch, then the download). Google Play's listing only exists from
 * launch, so until then its badge is shown dimmed with the date instead of a
 * dead link.
 */
export default function StoreBadges({
  className = "",
  align,
}: {
  className?: string;
  align?: "start" | "center" | "end";
}) {
  const live = isLaunched();
  const justify =
    align === "center" ? "justify-center" : align === "end" ? "justify-end" : align === "start" ? "justify-start" : "";
  return (
    <div className={`flex flex-wrap items-start gap-3 ${justify} ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block transition hover:-translate-y-px hover:opacity-90"
        aria-label={live ? "Download on the App Store" : "Pre-order on the App Store"}
      >
        <img src="/badges/app-store.svg" alt="Download on the App Store" className="h-[44px] w-auto sm:h-[52px]" />
      </a>
      {live ? (
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block transition hover:-translate-y-px hover:opacity-90"
          aria-label="Get it on Google Play"
        >
          <img src="/badges/google-play.png" alt="Get it on Google Play" className="h-[44px] w-auto sm:h-[52px]" />
        </a>
      ) : (
        <span className="flex flex-col items-center" aria-label="Google Play: out 1 December">
          <img src="/badges/google-play.png" alt="Get it on Google Play" className="h-[44px] w-auto sm:h-[52px] opacity-50" />
          <span className="mt-1 text-[12px] font-semibold text-ink/80">Out 1/12</span>
        </span>
      )}
    </div>
  );
}
