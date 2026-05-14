"use client";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Coffee,
  Gift,
  MapPin,
  Receipt,
  Sparkles,
  Star,
  Store as StoreIcon,
} from "lucide-react";
import { customerRecentOrders, customerStreakJourney, offersForCustomer, storeItems } from "@/lib/mock-data";
import { FoodTile } from "@/components/food-tile";

export default function CustomerHome() {
  return (
    <div className="space-y-4 pb-4">
      {/* Loyalty hero */}
      <Link href="/app/wallet">
        <div className="relative m-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#C1440E] to-[#7a2a08] p-4 text-white shadow-lg active:scale-[0.99]">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[#F5A623]/30 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-90">
                Saffron Circle · Gold
              </div>
              <div className="mt-1 flex items-end gap-2">
                <div className="font-display text-3xl font-extrabold">4,280</div>
                <div className="pb-1 text-xs font-semibold opacity-90">points</div>
              </div>
              <div className="mt-0.5 text-[11px] opacity-80">Wallet balance ₹1,240</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] opacity-80">Tier progress</div>
              <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-[72%] rounded-full bg-[#F5A623]" />
              </div>
              <div className="mt-1 text-[10px] opacity-80">720 to Platinum</div>
            </div>
          </div>
          <div className="relative mt-3 flex items-center justify-between rounded-xl bg-black/15 px-3 py-2 text-xs">
            <span>Tap to open wallet</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </Link>

      {/* Quick tiles */}
      <div className="mx-3 grid grid-cols-4 gap-2">
        <QuickTile href="/app/order" icon={Coffee} label="Order" tint="#C1440E" />
        <QuickTile href="/app/reserve" icon={Calendar} label="Reserve" tint="#C1440E" />
        <QuickTile href="/app/store" icon={StoreIcon} label="Store" tint="#F5A623" />
        <QuickTile href="/app/journey" icon={Sparkles} label="Streak" tint="#F5A623" />
      </div>

      {/* Store feature card */}
      <Link href="/app/store" className="mx-3 block active:scale-[0.99]">
        <div className="relative overflow-hidden rounded-2xl border border-[#f1d9b3] bg-gradient-to-br from-[#FFF6E8] to-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C1440E]">
                <StoreIcon className="h-3 w-3" />
                Saffron House Store
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#2a1810]">
                Take the kitchen home
              </div>
              <div className="mt-0.5 text-[11px] text-[#8a6a4a]">
                Coffee, mugs, aprons & more — shipped free over ₹699
              </div>
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#C1440E] px-3 py-1 text-[10px] font-bold text-white">
                Shop now <ArrowRight className="h-3 w-3" />
              </div>
            </div>
            <div className="flex gap-1.5">
              {storeItems.slice(0, 3).map((s, i) => (
                <div
                  key={s.id}
                  className="h-16 w-12 rounded-lg shadow-sm"
                  style={{ transform: `rotate(${(i - 1) * 6}deg)`, zIndex: 3 - i }}
                >
                  <FoodTile kind={s.image} size="sm" className="h-full w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Link>

      {/* Streak mini */}
      <div className="mx-3 rounded-2xl border border-[#f1d9b3] bg-white p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#C1440E]">
              {customerStreakJourney.title}
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[#2a1810]">
              {customerStreakJourney.subtitle}
            </div>
          </div>
          <Link href="/app/journey" className="text-[11px] font-semibold text-[#C1440E]">
            View all →
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-1">
          {customerStreakJourney.steps.map((s, i) => (
            <div key={s.n} className="flex flex-1 items-center">
              <div
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                  s.done
                    ? "bg-[#C1440E] text-white"
                    : s.current
                      ? "bg-[#F5A623] text-[#2a1810] ring-2 ring-[#F5A623]/40"
                      : "bg-[#f1d9b3] text-[#8a6a4a]"
                }`}
              >
                {s.n}
              </div>
              {i < customerStreakJourney.steps.length - 1 && (
                <div className={`mx-1 h-0.5 flex-1 ${s.done ? "bg-[#C1440E]" : "bg-[#f1d9b3]"}`} />
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 text-[11px] text-[#8a6a4a]">
          Up next: <span className="font-semibold text-[#2a1810]">{customerStreakJourney.steps[2].reward}</span>
        </div>
      </div>

      {/* Offers */}
      <div className="mx-3">
        <div className="flex items-center justify-between">
          <div className="font-display text-sm font-bold text-[#2a1810]">Just for you</div>
          <Link href="/app/offers" className="text-[11px] font-semibold text-[#C1440E]">
            See all →
          </Link>
        </div>
        <div className="mt-2 -mx-3 flex gap-3 overflow-x-auto px-3 pb-2 no-scrollbar">
          {offersForCustomer.map((o) => (
            <div
              key={o.id}
              className={`min-w-[70%] shrink-0 rounded-2xl p-4 text-white ${
                o.accent ? "bg-gradient-to-br from-[#C1440E] to-[#7a2a08]" : "bg-gradient-to-br from-[#2a1810] to-[#0f0805]"
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5A623]">
                {o.tag}
              </div>
              <div className="mt-2 font-display text-base font-bold leading-tight">{o.title}</div>
              <div className="mt-1 text-[11px] opacity-80">{o.sub}</div>
              <button className="mt-3 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
                Claim →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent visits */}
      <div className="mx-3 space-y-2">
        <div className="font-display text-sm font-bold text-[#2a1810]">Recent visits</div>
        {customerRecentOrders.map((o) => (
          <div key={o.id} className="flex gap-3 rounded-xl border border-[#f1d9b3] bg-white p-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#FFF6E8]">
              <Receipt className="h-4 w-4 text-[#C1440E]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-semibold text-[#2a1810]">{o.outlet}</div>
                <div className="text-[10px] text-[#8a6a4a]">{o.when}</div>
              </div>
              <div className="mt-0.5 line-clamp-1 text-[11px] text-[#8a6a4a]">{o.items}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm font-bold text-[#2a1810]">₹{o.total.toLocaleString("en-IN")}</span>
                <span className="rounded-full bg-[#FFF6E8] px-2 py-0.5 text-[10px] font-bold text-[#C1440E]">
                  +{o.earned} pts
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Outlet */}
      <Link href="/app/reserve" className="mx-3 block rounded-2xl border border-[#f1d9b3] bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#FFF6E8]">
            <MapPin className="h-4 w-4 text-[#C1440E]" />
          </div>
          <div className="flex-1">
            <div className="text-[11px] font-semibold text-[#2a1810]">Nearest outlet · Koramangala</div>
            <div className="text-[10px] text-[#8a6a4a]">0.8 km · Open until 11 PM · 4.7 ★</div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#8a6a4a]" />
        </div>
      </Link>

      <div className="mx-3 rounded-xl bg-[#FFF6E8] p-3 text-center text-[11px] text-[#8a6a4a]">
        Have questions? Reply to us on WhatsApp — we're always there.
      </div>
    </div>
  );
}

function QuickTile({
  href,
  icon: Icon,
  label,
  tint,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  tint: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1 rounded-xl border border-[#f1d9b3] bg-white p-3 active:scale-[0.97]"
    >
      <div
        className="grid h-9 w-9 place-items-center rounded-lg text-white"
        style={{ background: tint }}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="text-[11px] font-semibold text-[#2a1810]">{label}</div>
    </Link>
  );
}
