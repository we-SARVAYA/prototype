"use client";
import { useEffect, useState } from "react";
import { Check, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { offersForCustomer } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Offer = (typeof offersForCustomer)[number] & {
  detail?: string;
  expires?: string;
};

const allOffers: Offer[] = [
  ...offersForCustomer.map((o) => ({
    ...o,
    detail:
      "Auto-applied at checkout. Stacks with your tier perks. Valid across all Saffron House outlets in India.",
    expires: "7 days",
  })),
  {
    id: "of5",
    title: "Buy 1 biryani, get 50% off the 2nd",
    sub: "Tuesdays only",
    tag: "Every week",
    accent: false,
    detail: "Dine-in only at participating outlets. 50% off applies to the lower-priced biryani.",
    expires: "Recurring",
  },
  {
    id: "of6",
    title: "Invite a friend → you both get ₹100",
    sub: "Unlimited referrals",
    tag: "Referral",
    accent: true,
    detail: "Friend joins via your link and places one order ≥ ₹400. Credits drop into both wallets.",
    expires: "Always on",
  },
  {
    id: "of7",
    title: "Monsoon Menu early access",
    sub: "Gold tier and above",
    tag: "VIP",
    accent: false,
    detail: "5 chef-special monsoon dishes unlocked a week before public launch. Reserve a table to preview.",
    expires: "Jul 14, 2026",
  },
  {
    id: "of8",
    title: "Free delivery on orders over ₹699",
    sub: "Saturday & Sunday",
    tag: "Weekend",
    accent: true,
    detail: "Applies to app orders within 6 km. Discount shown at checkout before payment.",
    expires: "Weekends",
  },
];

export default function OffersPage() {
  const [claimed, setClaimed] = useState<Set<string>>(new Set());
  const [openId, setOpenId] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const claim = (o: Offer) => {
    if (claimed.has(o.id)) return;
    setClaimed((s) => new Set(s).add(o.id));
    setFlash(`${o.title} claimed — auto-applies at checkout.`);
  };

  return (
    <div className="space-y-3 p-3 pb-4">
      <div className="rounded-xl bg-[#FFF6E8] p-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#C1440E]">
          <Sparkles className="h-3.5 w-3.5" />
          Personalized for you, Priya
        </div>
        <div className="mt-1 text-[11px] text-[#8a6a4a]">
          We tune these based on what you order and how often you visit — fresh every week.
        </div>
      </div>

      {flash && (
        <div className="flex items-center gap-2 rounded-xl border border-[#cfe7d4] bg-[#eef9f0] px-3 py-2 text-[11px] font-semibold text-[#0f6c3e]">
          <Check className="h-3.5 w-3.5" />
          {flash}
        </div>
      )}

      {allOffers.map((o) => {
        const isClaimed = claimed.has(o.id);
        const isOpen = openId === o.id;
        return (
          <div
            key={o.id}
            className={`relative overflow-hidden rounded-2xl p-4 text-white ${
              o.accent
                ? "bg-gradient-to-br from-[#C1440E] to-[#7a2a08]"
                : "bg-gradient-to-br from-[#2a1810] to-[#4a2410]"
            }`}
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#F5A623]/25 blur-2xl" />
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5A623]">
                    {o.tag}
                  </div>
                  {isClaimed && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold backdrop-blur">
                      <Check className="h-2.5 w-2.5" /> Claimed
                    </span>
                  )}
                </div>
                <div className="mt-1.5 font-display text-base font-bold leading-tight">{o.title}</div>
                <div className="mt-1 text-[11px] opacity-80">{o.sub}</div>

                {isOpen && (
                  <div className="mt-2.5 rounded-lg bg-white/10 p-2.5 text-[11px] leading-snug backdrop-blur">
                    <div className="opacity-90">{o.detail}</div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] opacity-70">
                      <span className="font-mono uppercase tracking-wider">
                        Code: SAF-{o.id.toUpperCase()}
                      </span>
                      <span>Expires: {o.expires}</span>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => claim(o)}
                    disabled={isClaimed}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors",
                      isClaimed
                        ? "bg-white/20 text-white/80"
                        : "bg-white text-[#C1440E]",
                    )}
                  >
                    {isClaimed ? "Claimed" : "Claim"}
                  </button>
                  <button
                    onClick={() => setOpenId(isOpen ? null : o.id)}
                    className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold backdrop-blur"
                  >
                    {isOpen ? (
                      <>
                        Hide <ChevronUp className="h-3 w-3" />
                      </>
                    ) : (
                      <>
                        Details <ChevronDown className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="hidden h-16 w-16 shrink-0 rounded-xl bg-white/10 sm:block" />
            </div>
          </div>
        );
      })}

      <div className="rounded-xl border border-dashed border-[#f1d9b3] p-4 text-center text-[11px] text-[#8a6a4a]">
        You've redeemed <span className="font-bold text-[#C1440E]">{14 + claimed.size} offers</span> in the last
        30 days — top 8% of all Saffron Circle members.
      </div>
    </div>
  );
}
