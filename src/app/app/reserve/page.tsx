"use client";
import { useState } from "react";
import { Check, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const OUTLETS = ["Koramangala", "Indiranagar", "HSR", "Whitefield", "Bandra (Mumbai)"];
const DATES = Array.from({ length: 7 }).map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    date: d.getDate(),
    raw: d.toISOString(),
  };
});
const TIMES = ["12:30", "13:00", "13:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

export default function ReservePage() {
  const [outlet, setOutlet] = useState(OUTLETS[0]);
  const [dateIdx, setDateIdx] = useState(2);
  const [time, setTime] = useState("19:30");
  const [guests, setGuests] = useState(4);
  const [stage, setStage] = useState<"form" | "done">("form");

  if (stage === "done") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
          <Check className="h-8 w-8" />
        </div>
        <div className="font-display text-xl font-bold text-[#2a1810]">Table confirmed!</div>
        <div className="max-w-[240px] text-sm text-[#8a6a4a]">
          {guests} guests · {DATES[dateIdx].day}, {DATES[dateIdx].date} · {time} · Saffron House {outlet}
        </div>
        <div className="rounded-xl border border-[#f1d9b3] bg-[#FFF6E8] p-3 text-xs text-[#8a6a4a]">
          You'll get a WhatsApp reminder 2 hours before your booking.
        </div>
        <button
          onClick={() => setStage("form")}
          className="mt-2 rounded-full bg-[#C1440E] px-6 py-2 text-sm font-bold text-white"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto p-3">
        <div className="rounded-xl border border-[#f1d9b3] bg-white p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a6a4a]">Outlet</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {OUTLETS.map((o) => (
              <button
                key={o}
                onClick={() => setOutlet(o)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[11px] font-semibold",
                  outlet === o ? "bg-[#C1440E] text-white" : "bg-[#FFF6E8] text-[#8a6a4a]",
                )}
              >
                {o}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a6a4a]">Date</div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {DATES.map((d, i) => (
              <button
                key={d.raw}
                onClick={() => setDateIdx(i)}
                className={cn(
                  "flex min-w-[56px] shrink-0 flex-col items-center rounded-xl border py-2",
                  dateIdx === i
                    ? "border-[#C1440E] bg-[#C1440E] text-white"
                    : "border-[#f1d9b3] bg-white text-[#2a1810]",
                )}
              >
                <span className="text-[10px] font-semibold uppercase opacity-80">{d.day}</span>
                <span className="mt-0.5 font-display text-lg font-bold">{d.date}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a6a4a]">Time</div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {TIMES.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={cn(
                  "rounded-lg border px-2 py-2 text-center text-[11px] font-semibold",
                  time === t
                    ? "border-[#C1440E] bg-[#C1440E] text-white"
                    : "border-[#f1d9b3] bg-white text-[#2a1810]",
                )}
              >
                <Clock className="mx-auto mb-0.5 h-3 w-3" />
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#C1440E]" />
              <div className="text-sm font-semibold text-[#2a1810]">Guests</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF6E8] text-[#C1440E]"
              >
                −
              </button>
              <span className="w-6 text-center font-bold">{guests}</span>
              <button
                onClick={() => setGuests(Math.min(12, guests + 1))}
                className="grid h-8 w-8 place-items-center rounded-full bg-[#C1440E] text-white"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-dashed border-[#C1440E]/30 bg-[#FFF6E8] p-3 text-[11px] text-[#8a6a4a]">
          <span className="font-bold text-[#C1440E]">Gold perk:</span> priority seating if you arrive within 15 mins of your slot.
        </div>
      </div>
      <div className="border-t border-[#f1d9b3] bg-white p-3">
        <button
          onClick={() => setStage("done")}
          className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
        >
          Confirm reservation
        </button>
      </div>
    </div>
  );
}
