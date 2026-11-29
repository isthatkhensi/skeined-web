import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { APP_STORE_URL, LAUNCH_AT } from "../lib/links";

/**
 * A story-style countdown sticker pinned to the hero phone. Ticks every second
 * until LAUNCH_AT, then turns into a "We're live" sticker by itself, so the
 * page needs no redeploy at 07:00.
 */
function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function LaunchSticker({ className = "" }: { className?: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = LAUNCH_AT.getTime() - now;
  const live = left <= 0;
  const t = parts(left);
  const units: [string, number][] = [
    ["days", t.d],
    ["hrs", t.h],
    ["min", t.m],
    ["sec", t.s],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: -4, y: [0, -6, 0] }}
      transition={{
        opacity: { delay: 0.7, duration: 0.4 },
        scale: { delay: 0.7, type: "spring", stiffness: 260, damping: 16 },
        rotate: { delay: 0.7, type: "spring", stiffness: 260, damping: 16 },
        y: { delay: 1.2, duration: 4, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`relative w-[232px] rounded-[22px] bg-white p-4 text-center text-ink shadow-2xl shadow-black/15 ring-1 ring-black/5 sm:w-[268px] sm:p-5 ${className}`}
    >
      {/* the pin */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-clay shadow-md ring-4 ring-white"
      />

      {live ? (
        <>
          <p className="pt-1 text-[30px] font-extrabold leading-none tracking-tight sm:text-[34px]">
            We’re live.
          </p>
          <p className="mt-2 text-[14px] font-medium text-muted">Out now on iPhone and Android.</p>
          <a
            href="#download"
            className="mt-4 block rounded-full bg-clay px-4 py-3 text-[14px] font-bold text-ink transition hover:opacity-90"
          >
            Get the app
          </a>
        </>
      ) : (
        <>
          <div className="flex items-start justify-center gap-1.5 pt-1" aria-live="off">
            {units.map(([label, n], i) => (
              <div key={label} className="flex items-start gap-1.5">
                {i > 0 && <span className="pt-1 text-[22px] font-bold text-clay sm:text-[26px]">:</span>}
                <div className="flex flex-col items-center">
                  <span className="min-w-[2ch] rounded-lg bg-clay-tint px-1.5 py-1 text-[24px] font-extrabold tabular-nums leading-none sm:text-[28px]">
                    {pad(n)}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[14px] font-semibold">Out Tue 1/12 at 07:00</p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full bg-clay px-4 py-3 text-[14px] font-bold text-ink transition hover:opacity-90"
          >
            Pre-order on iPhone →
          </a>
        </>
      )}
    </motion.div>
  );
}
