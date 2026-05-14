"use client";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode } from "react";
import { ArrowLeft, Battery, Signal, Wifi } from "lucide-react";
import { CustomerTabBar } from "./tab-bar";
import { SaffronLogo } from "@/components/brand/saffron-logo";
import { Button } from "@/components/ui/button";

const TITLES: Record<string, string> = {
  "/app": "Home",
  "/app/wallet": "Loyalty wallet",
  "/app/offers": "Offers",
  "/app/order": "Order online",
  "/app/reserve": "Reserve a table",
  "/app/journey": "Your streak",
  "/app/store": "Store",
  "/app/feedback": "Feedback",
  "/app/profile": "Profile",
};

export function DeviceStage({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/app";
  const router = useRouter();
  const title = TITLES[pathname] || "Saffron House";
  const isHome = pathname === "/app";
  const time = "9:41";

  return (
    <div className="flex min-h-screen items-start justify-center px-4 py-10 md:py-16">
      <div className="relative flex w-full flex-col items-center gap-6 md:flex-row md:items-start md:justify-center md:gap-12">
        {/* Left — context panel (pitch-style) */}
        <aside className="hidden w-[280px] shrink-0 pt-6 text-white/80 md:block">
          <div className="rounded-2xl bg-white/5 p-5 backdrop-blur-sm ring-1 ring-white/10">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F5A623]">
              A branded FUDR app
            </div>
            <div className="mt-1 font-display text-xl font-bold text-white">Saffron House</div>
            <div className="mt-2 text-sm text-white/70">
              Everything you'd expect in a private-label loyalty app for an Indian casual-dining chain.
            </div>
            <div className="mt-5 space-y-3 text-[13px]">
              <Bullet text="Tap the bottom tabs to navigate" />
              <Bullet text="Earn & redeem points at checkout" />
              <Bullet text="Reserve, order, and review — all inline" />
              <Bullet text="Streak journey updates live as you 'visit'" />
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-white/5 p-5 backdrop-blur-sm ring-1 ring-white/10">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F5A623]">Demo account</div>
            <div className="mt-1 text-sm font-semibold text-white">Priya Menon — Gold tier</div>
            <div className="mt-0.5 text-xs text-white/60">4,280 pts · ₹1,240 wallet · 42 visits</div>
          </div>
        </aside>

        {/* Phone */}
        <div className="device-frame shrink-0">
          <div className="device-notch" />
          <div className="device-screen">
            {/* status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-[#2a1810]">
              <span>{time}</span>
              <span className="flex items-center gap-1.5">
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
                <Battery className="h-3.5 w-3.5" />
              </span>
            </div>
            {/* header */}
            <div className="flex items-center justify-between border-b border-[#f1d9b3] bg-[#FFF6E8] px-4 py-3">
              {isHome ? (
                <SaffronLogo size="sm" />
              ) : (
                <button
                  onClick={() => router.back()}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#C1440E]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              )}
              <div className="font-display text-sm font-bold text-[#2a1810]">{title}</div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C1440E] text-[10px] font-bold text-white">
                PM
              </div>
            </div>
            {/* scroll area */}
            <div className="flex h-[calc(100%-108px)] flex-col bg-[#FFFBF4]">
              <div className="flex-1 overflow-y-auto">{children}</div>
              <CustomerTabBar />
            </div>
          </div>
        </div>

        {/* Right — keyboard hint */}
        <aside className="hidden w-[240px] shrink-0 pt-6 md:block">
          <div className="rounded-2xl bg-white/5 p-5 backdrop-blur-sm ring-1 ring-white/10">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F5A623]">
              Feature touchpoints
            </div>
            <div className="mt-3 space-y-2 text-xs text-white/70">
              <Touch label="Loyalty Engine" screen="Home, Wallet" />
              <Touch label="Brand Wallet + VIP" screen="Wallet" />
              <Touch label="Personalized Marketing" screen="Offers" />
              <Touch label="Connected Journeys" screen="Streak" />
              <Touch label="Frictionless Ordering" screen="Order" />
              <Touch label="Table Reservation" screen="Reserve" />
              <Touch label="Merch & Coffee Store" screen="Store" />
              <Touch label="Guest Feedback" screen="Feedback" />
              <Touch label="WhatsApp + IG" screen="Profile" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
      <span className="text-white/80">{text}</span>
    </div>
  );
}

function Touch({ label, screen }: { label: string; screen: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-b-0">
      <span>{label}</span>
      <span className="font-mono text-[10px] text-white/40">{screen}</span>
    </div>
  );
}
