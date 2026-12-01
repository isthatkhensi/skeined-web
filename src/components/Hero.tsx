import { motion } from "framer-motion";
import Brand from "./Brand";
import StoreBadges from "./StoreBadges";
import FoundingCounter from "./FoundingCounter";
import LaunchSticker from "./LaunchSticker";
import heroMockup from "../assets/skeined-counter.png";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
];

export default function Hero() {
  return (
    <section className="p-4">
      <div className="hero-cloud relative flex min-h-[640px] flex-col overflow-hidden rounded-card px-5 pt-7 sm:min-h-[760px] sm:px-10 lg:min-h-[820px] lg:px-16">
        {/* nav */}
        <nav className="relative z-10 flex w-full items-center justify-between text-ink">
          <Brand className="text-ink" />

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium text-ink/80 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative inline-block transition before:absolute before:-inset-x-2 before:-inset-y-3.5 before:content-[''] hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#download"
            className="rounded-full bg-clay px-5 py-3.5 text-xs font-semibold tracking-wide text-ink shadow-sm transition hover:opacity-90"
          >
            Get the app
          </a>
        </nav>

        {/* two-column: copy left, phone (with counter under it) right */}
        <div className="grid min-w-0 flex-1 gap-8 pt-8 lg:grid-cols-2 lg:items-end lg:gap-10">
          {/* LEFT — copy */}
          <div className="min-w-0 self-center pb-8 text-center text-ink lg:pb-16 lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mx-auto max-w-[9ch] text-[clamp(3rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.03em] lg:mx-0"
            >
              <span className="block font-light">Make more.</span>
              <span className="block font-extrabold">Frog less.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mx-auto mt-5 max-w-[440px] text-[18px] leading-relaxed text-ink/90 lg:mx-0"
            >
              Bring in a YouTube tutorial or a PDF, and it becomes rows that
              tell you what to do next. Scan your yarn labels into your stash.
              And when both hands are busy, just count out loud.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mx-auto mt-7 w-full max-w-[440px] lg:mx-0"
            >
              <StoreBadges placement="hero" className="justify-center lg:justify-start" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mx-auto mt-6 w-full max-w-[440px] lg:mx-0"
            >
              <FoundingCounter className="text-left" />
            </motion.div>
          </div>

          {/* RIGHT — phone flush to block bottom, counter overlapping its base */}
          <div className="relative flex min-w-0 justify-center self-end lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              // Desktop was right at 440 all along — only the phone was wrong,
              // where the mockup dominated the fold and pushed the waitlist form
              // and Founding Member card out of view. So the reduction applies
              // to mobile only (founder, 2026-08-17).
              className="relative w-full max-w-[308px] md:max-w-[440px]"
            >
              {/* Mobile: centred over the top of the phone. Desktop: on the phone's
                  left side, half on and half off, so the layout keeps its width. */}
              <div className="absolute -top-10 left-1/2 z-10 -translate-x-1/2 lg:left-auto lg:right-full lg:top-[34%] lg:translate-x-[45%]">
                <LaunchSticker />
              </div>
              <img
                src={heroMockup}
                alt="Skeined app preview"
                className="block h-auto w-full object-contain"
                width={1419}
                height={2276}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
