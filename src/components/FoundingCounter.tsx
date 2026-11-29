import { detectCurrency, FOUNDING_PRICE } from "../lib/pricing";
import { FOUNDING_TOTAL, useFoundingSpots } from "../lib/useFoundingSpots";

/** Founding Member card with the live number of places left. */
export default function FoundingCounter({ className = "" }: { className?: string }) {
  const left = useFoundingSpots();
  const founding = FOUNDING_PRICE[detectCurrency()];
  const taken = left === null ? 0 : FOUNDING_TOTAL - left;
  return (
    <div className={`rounded-xl border border-linen bg-card p-4 shadow-md shadow-black/5 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-bold text-ink">Founding Members</p>
        {left !== null && (
          <p className="text-sm font-semibold text-clay-ink" aria-live="polite">
            {left === 0 ? "All 50 spots taken" : `${left} of ${FOUNDING_TOTAL} spots left`}
          </p>
        )}
      </div>
      {left !== null && (
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-clay-tint" aria-hidden="true">
          <div
            className="h-full rounded-full bg-clay transition-all duration-700"
            style={{ width: `${(taken / FOUNDING_TOTAL) * 100}%` }}
          />
        </div>
      )}
      <p className="mt-2 text-sm text-ink">
        {left === 0
          ? "Every Founding Member place has gone. Pro is still available as a subscription."
          : `The first ${FOUNDING_TOTAL} members get Pro for life — ${founding} once, never a subscription. Claim it in the app.`}
      </p>
    </div>
  );
}
