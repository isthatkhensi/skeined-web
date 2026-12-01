import Reveal from "./Reveal";
import StoreBadges from "./StoreBadges";
import FoundingCounter from "./FoundingCounter";
import { isLaunched } from "../lib/links";

export default function DownloadCta() {
  const live = isLaunched();
  return (
    <section id="download" className="scroll-mt-8 py-16 sm:py-24" aria-labelledby="download-heading">
      <div className="mx-auto max-w-content px-5 sm:px-10">
        <Reveal className="mx-auto max-w-[620px] text-center">
          <h2
            id="download-heading"
            className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          >
            Ready to cast on?
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            {live
              ? "Skeined is out now on iPhone and Android."
              : "Skeined is out 1/12 at 07:00. Pre-order on iPhone now and it downloads itself on launch day."}
          </p>
          <StoreBadges placement="download-cta" align="center" className="mt-7" />
          <FoundingCounter className="mx-auto mt-8 max-w-[440px] text-left" />
        </Reveal>
      </div>
    </section>
  );
}
