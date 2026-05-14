"use client";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown, Check, Coffee, Crown, Gift, Plus, ScanLine, Sparkles, X } from "lucide-react";
import { customerTiers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Activity = { t: string; when: string; delta: string; kind: "in" | "out" };

const seedActivity: Activity[] = [
  { t: "Order at Koramangala", when: "Today", delta: "+45 pts", kind: "in" },
  { t: "Redeemed free lassi", when: "Apr 22", delta: "-500 pts", kind: "out" },
  { t: "Order at HSR", when: "Apr 20", delta: "+52 pts", kind: "in" },
  { t: "Wallet top-up", when: "Apr 15", delta: "+₹1,000", kind: "in" },
  { t: "Birthday bonus", when: "Apr 2", delta: "+200 pts", kind: "in" },
];

type Reward = { id: string; t: string; cost: number; icon: typeof Coffee };
const catalog: Reward[] = [
  { id: "c1", t: "Free mango lassi", cost: 500, icon: Coffee },
  { id: "c2", t: "Free dessert", cost: 800, icon: Gift },
  { id: "c3", t: "₹200 off order", cost: 1000, icon: Gift },
  { id: "c4", t: "Chef's tasting platter", cost: 4000, icon: Crown },
];

const TOPUP_AMOUNTS = [100, 500, 1000, 2000];

export default function CustomerWalletPage() {
  const [points, setPoints] = useState(4280);
  const [wallet, setWallet] = useState(1240);
  const [activity, setActivity] = useState<Activity[]>(seedActivity);
  const [topupOpen, setTopupOpen] = useState(false);
  const [topupAmount, setTopupAmount] = useState<number>(500);
  const [scanOpen, setScanOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const platinumGap = Math.max(0, 5000 - points);
  const progressPct = Math.min(100, Math.round((points / 5000) * 100));

  const confirmTopup = () => {
    const bonus = topupAmount >= 1000 ? Math.round(topupAmount * 0.1) : 0;
    setWallet((w) => w + topupAmount + bonus);
    setActivity((a) => [
      {
        t: bonus > 0 ? `Top-up ₹${topupAmount} (+₹${bonus} bonus)` : `Wallet top-up`,
        when: "Just now",
        delta: `+₹${(topupAmount + bonus).toLocaleString("en-IN")}`,
        kind: "in",
      },
      ...a,
    ]);
    setTopupOpen(false);
    setFlash(
      bonus > 0
        ? `₹${topupAmount} added — bonus ₹${bonus} on top.`
        : `₹${topupAmount} added to wallet.`,
    );
  };

  const redeem = (r: Reward) => {
    if (points < r.cost) {
      setFlash(`Need ${(r.cost - points).toLocaleString("en-IN")} more pts for ${r.t}.`);
      return;
    }
    setPoints((p) => p - r.cost);
    setActivity((a) => [
      { t: `Redeemed ${r.t}`, when: "Just now", delta: `-${r.cost} pts`, kind: "out" },
      ...a,
    ]);
    setFlash(`Redeemed ${r.t}. Voucher in your account.`);
  };

  return (
    <div className="relative">
      {/* Scan overlay */}
      {scanOpen && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#2a1810] p-6 text-white">
          <button
            onClick={() => setScanOpen(false)}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F5A623]">
            Scan at checkout
          </div>
          <div className="font-display text-lg font-bold">Priya Menon · Gold</div>
          <div className="grid h-56 w-56 place-items-center rounded-2xl bg-white p-4">
            <div className="qr-pattern relative grid h-full w-full grid-cols-12 grid-rows-12 gap-[2px] overflow-hidden rounded-md">
              {Array.from({ length: 144 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "rounded-[1px]",
                    (i * 37) % 3 === 0 ? "bg-[#2a1810]" : "bg-transparent",
                  )}
                />
              ))}
              <div className="absolute left-1 top-1 h-8 w-8 rounded border-4 border-[#2a1810] bg-white" />
              <div className="absolute right-1 top-1 h-8 w-8 rounded border-4 border-[#2a1810] bg-white" />
              <div className="absolute bottom-1 left-1 h-8 w-8 rounded border-4 border-[#2a1810] bg-white" />
            </div>
          </div>
          <div className="text-center text-xs text-white/70">
            Cashier scans this once at billing. Points + wallet apply automatically.
          </div>
          <div className="rounded-xl bg-white/10 px-4 py-2 text-center text-xs">
            <span className="font-mono font-semibold">SC-{(8042 + points).toString(36).toUpperCase()}</span>
            <span className="ml-2 opacity-60">expires in 2:00</span>
          </div>
        </div>
      )}

      <div className="space-y-4 pb-4">
        {/* Points card */}
        <div className="relative m-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#C1440E] to-[#7a2a08] p-5 text-white shadow-lg">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#F5A623]/30 blur-3xl" />
          <div className="relative">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-90">
              Saffron Circle balance
            </div>
            <div className="mt-2 flex items-end gap-2">
              <div className="font-display text-4xl font-extrabold">
                {points.toLocaleString("en-IN")}
              </div>
              <div className="pb-1 text-sm font-semibold opacity-90">points</div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-[#F5A623] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[11px] opacity-90">
              <span>Gold tier</span>
              <span>
                {platinumGap > 0
                  ? `${platinumGap.toLocaleString("en-IN")} to Platinum`
                  : "Platinum unlocked"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() =>
                  document
                    .getElementById("redeem-catalogue")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="rounded-xl bg-white/15 py-2.5 text-xs font-semibold backdrop-blur"
              >
                Redeem points
              </button>
              <button
                onClick={() => setScanOpen(true)}
                className="rounded-xl bg-white py-2.5 text-xs font-bold text-[#C1440E]"
              >
                Scan at checkout
              </button>
            </div>
          </div>
        </div>

        {flash && (
          <div className="mx-3 flex items-center gap-2 rounded-xl border border-[#cfe7d4] bg-[#eef9f0] px-3 py-2 text-[11px] font-semibold text-[#0f6c3e]">
            <Sparkles className="h-3.5 w-3.5" />
            {flash}
          </div>
        )}

        {/* Wallet card */}
        <div className="mx-3 rounded-2xl border border-[#f1d9b3] bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a6a4a]">
                Brand wallet
              </div>
              <div className="mt-1 font-display text-2xl font-extrabold text-[#2a1810]">
                ₹{wallet.toLocaleString("en-IN")}
              </div>
              <div className="mt-0.5 text-[11px] text-[#8a6a4a]">
                +10% bonus on top-ups of ₹1,000+
              </div>
            </div>
            <button
              onClick={() => setTopupOpen((v) => !v)}
              className="flex items-center gap-1 rounded-full bg-[#C1440E] px-3 py-1.5 text-[11px] font-bold text-white"
            >
              <Plus className="h-3 w-3" /> Top up
            </button>
          </div>

          {topupOpen && (
            <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-[#FFF6E8] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a6a4a]">
                Choose amount
              </div>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {TOPUP_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setTopupAmount(a)}
                    className={cn(
                      "rounded-lg border py-2 text-xs font-bold transition-colors",
                      topupAmount === a
                        ? "border-[#C1440E] bg-[#C1440E] text-white"
                        : "border-[#f1d9b3] bg-white text-[#2a1810]",
                    )}
                  >
                    ₹{a}
                  </button>
                ))}
              </div>
              {topupAmount >= 1000 && (
                <div className="mt-2 text-[10px] font-semibold text-[#0f6c3e]">
                  +₹{Math.round(topupAmount * 0.1)} bonus on this top-up
                </div>
              )}
              <button
                onClick={confirmTopup}
                className="mt-3 flex w-full items-center justify-center gap-1 rounded-full bg-[#C1440E] py-2 text-xs font-bold text-white"
              >
                <Check className="h-3.5 w-3.5" /> Add ₹{topupAmount} via UPI
              </button>
            </div>
          )}
        </div>

        {/* Tiers */}
        <div className="mx-3">
          <div className="font-display text-sm font-bold text-[#2a1810]">Tier perks</div>
          <div className="mt-2 space-y-2">
            {customerTiers.map((t) => {
              const active = t.name === "Gold";
              return (
                <div
                  key={t.name}
                  className={`flex items-start gap-3 rounded-xl border p-3 ${
                    active ? "border-[#C1440E] bg-[#FFF6E8]" : "border-[#f1d9b3] bg-white"
                  }`}
                >
                  <div className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white", t.color)}>
                    <Crown className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-bold text-[#2a1810]">{t.name}</div>
                      {active && (
                        <span className="rounded-full bg-[#C1440E] px-2 py-0.5 text-[9px] font-bold text-white">
                          Current
                        </span>
                      )}
                      <span className="text-[10px] text-[#8a6a4a]">{t.min.toLocaleString()}+ pts</span>
                    </div>
                    <div className="mt-1 text-[11px] text-[#8a6a4a]">{t.perks.join(" • ")}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Redeem catalogue */}
        <div id="redeem-catalogue" className="mx-3 scroll-mt-3">
          <div className="font-display text-sm font-bold text-[#2a1810]">Redeem catalogue</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {catalog.map((r) => {
              const affordable = points >= r.cost;
              return (
                <div
                  key={r.id}
                  className={cn(
                    "rounded-xl border bg-white p-3",
                    affordable ? "border-[#f1d9b3]" : "border-[#f1d9b3] opacity-60",
                  )}
                >
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#FFF6E8]">
                    <r.icon className="h-4 w-4 text-[#C1440E]" />
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-[#2a1810]">{r.t}</div>
                  <div className="mt-0.5 text-[10px] text-[#8a6a4a]">{r.cost.toLocaleString()} pts</div>
                  <button
                    onClick={() => redeem(r)}
                    disabled={!affordable}
                    className={cn(
                      "mt-2 w-full rounded-full py-1.5 text-[10px] font-bold text-white transition-colors",
                      affordable ? "bg-[#C1440E]" : "bg-[#C1440E]/40",
                    )}
                  >
                    Redeem
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity */}
        <div className="mx-3">
          <div className="font-display text-sm font-bold text-[#2a1810]">Recent activity</div>
          <div className="mt-2 divide-y divide-[#f1d9b3] rounded-xl border border-[#f1d9b3] bg-white">
            {activity.map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`grid h-7 w-7 place-items-center rounded-full ${
                      a.kind === "in" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {a.kind === "in" ? (
                      <ArrowUp className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowDown className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-[#2a1810]">{a.t}</div>
                    <div className="text-[10px] text-[#8a6a4a]">{a.when}</div>
                  </div>
                </div>
                <div
                  className={`text-xs font-bold ${a.kind === "in" ? "text-green-700" : "text-red-700"}`}
                >
                  {a.delta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
