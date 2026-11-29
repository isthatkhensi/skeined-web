import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export const FOUNDING_TOTAL = 50;

/**
 * Live count of Founding Member places left, from the same database function
 * the app's paywall uses (founding_member_slots_remaining(): 50 minus paid
 * purchases; gifted testers never count). Returns null while loading or if the
 * call fails — callers then show the cap without a number, never a guess.
 */
export function useFoundingSpots(): number | null {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    if (!supabase) return;
    supabase.rpc("founding_member_slots_remaining").then(({ data, error }) => {
      if (!alive || error || typeof data !== "number") return;
      setLeft(Math.max(0, Math.min(FOUNDING_TOTAL, data)));
    });
    return () => {
      alive = false;
    };
  }, []);
  return left;
}
