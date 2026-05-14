"use client";
import { Check, Flame, Trophy } from "lucide-react";
import { customerStreakJourney } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function JourneyPage() {
  return (
    <div className="space-y-4 p-3 pb-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C1440E] to-[#7a2a08] p-5 text-white">
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#F5A623]/25 blur-2xl" />
        <div className="relative flex items-center gap-2">
          <Flame className="h-4 w-4 text-[#F5A623]" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5A623]">
            Current streak
          </span>
        </div>
        <div className="relative mt-2 font-display text-xl font-bold">
          {customerStreakJourney.title}
        </div>
        <div className="relative mt-1 max-w-[280px] text-[12px] opacity-90">
          {customerStreakJourney.subtitle}
        </div>
        <div className="relative mt-4 flex items-end justify-between">
          <div>
            <div className="font-display text-4xl font-extrabold">2 / 4</div>
            <div className="text-[11px] opacity-80">visits complete</div>
          </div>
          <div className="text-right text-[11px] opacity-80">
            <div>12 days left</div>
            <div>to finish</div>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="relative space-y-3">
        <div className="absolute left-[23px] top-4 h-[calc(100%-32px)] w-0.5 bg-[#f1d9b3]" />
        {customerStreakJourney.steps.map((s) => (
          <div key={s.n} className="relative flex items-start gap-3">
            <div
              className={cn(
                "relative z-10 grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full text-sm font-bold",
                s.done
                  ? "bg-[#C1440E] text-white shadow-md"
                  : s.current
                    ? "bg-[#F5A623] text-[#2a1810] ring-4 ring-[#F5A623]/30"
                    : "bg-[#f1d9b3] text-[#8a6a4a]",
              )}
            >
              {s.done ? <Check className="h-5 w-5" /> : s.n}
            </div>
            <div
              className={cn(
                "flex-1 rounded-xl border p-3",
                s.current
                  ? "border-[#F5A623] bg-[#FFF6E8]"
                  : s.done
                    ? "border-[#f1d9b3] bg-white opacity-80"
                    : "border-[#f1d9b3] bg-white",
              )}
            >
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
                  Visit {s.n}
                </div>
                {s.current && (
                  <span className="rounded-full bg-[#F5A623] px-2 py-0.5 text-[9px] font-bold text-[#2a1810]">
                    Up next
                  </span>
                )}
              </div>
              <div className="mt-1 text-sm font-bold text-[#2a1810]">{s.reward}</div>
              <div className="mt-0.5 text-[11px] text-[#8a6a4a]">
                {s.done ? "Completed" : s.current ? "Unlocks after this visit" : `Unlocks at visit ${s.n}`}
              </div>
            </div>
          </div>
        ))}
        {/* Finale */}
        <div className="relative flex items-start gap-3">
          <div className="relative z-10 grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F5A623] to-[#C1440E] text-white shadow">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="flex-1 rounded-xl border border-dashed border-[#C1440E] bg-gradient-to-br from-[#FFF6E8] to-white p-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#C1440E]">
              Finale
            </div>
            <div className="mt-1 text-sm font-bold text-[#2a1810]">Chef's tasting platter for 2</div>
            <div className="mt-0.5 text-[11px] text-[#8a6a4a]">
              A curated 6-course tasting. Complete the streak to unlock.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
