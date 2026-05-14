"use client";
import { useState } from "react";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const TAGS = ["Food quality", "Service", "Ambience", "Value", "Wait time", "Hygiene"];

export default function FeedbackPage() {
  const [score, setScore] = useState(5);
  const [selected, setSelected] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  const toggle = (t: string) =>
    setSelected((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
          <Check className="h-8 w-8" />
        </div>
        <div className="font-display text-xl font-bold text-[#2a1810]">Thank you!</div>
        <div className="max-w-[260px] text-sm text-[#8a6a4a]">
          Your feedback goes straight to the Koramangala outlet manager.
          {score <= 3 && " Someone from our team will reach out within an hour."}
        </div>
        {score >= 4 && (
          <div className="rounded-xl bg-[#FFF6E8] p-3 text-xs text-[#8a6a4a]">
            You've earned <span className="font-bold text-[#C1440E]">+25 pts</span> for sharing.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="rounded-xl bg-[#FFF6E8] p-3">
          <div className="text-[11px] font-bold text-[#C1440E]">
            How was your visit to Koramangala?
          </div>
          <div className="mt-0.5 text-[10px] text-[#8a6a4a]">Today, 1:12 PM · Order #SH-18420</div>
        </div>

        <div className="mt-6 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
            Rate your visit
          </div>
          <div className="mt-3 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setScore(n)}>
                <Star
                  className={cn(
                    "h-10 w-10 transition-all",
                    n <= score ? "fill-[#F5A623] text-[#F5A623]" : "text-[#f1d9b3]",
                    n <= score && "scale-110",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="mt-2 text-xs text-[#8a6a4a]">
            {["Terrible", "Not good", "Okay", "Great", "Amazing"][score - 1]}
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
            What stood out?
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TAGS.map((t) => (
              <button
                key={t}
                onClick={() => toggle(t)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-semibold",
                  selected.includes(t)
                    ? "bg-[#C1440E] text-white"
                    : "bg-white text-[#8a6a4a] ring-1 ring-[#f1d9b3]",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
            Anything you'd like to add?
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={4}
            placeholder="Optional — tell us more"
            className="mt-2 w-full rounded-xl border border-[#f1d9b3] bg-white p-3 text-sm focus:border-[#C1440E] focus:outline-none"
          />
        </div>
      </div>
      <div className="border-t border-[#f1d9b3] bg-white p-3">
        <button
          onClick={() => setDone(true)}
          className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
        >
          Submit feedback
        </button>
      </div>
    </div>
  );
}
