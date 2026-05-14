"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronRight,
  Heart,
  Instagram,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Receipt,
  Shield,
  Star,
} from "lucide-react";

const rows = [
  { icon: Receipt, label: "Order history", href: "/app" },
  { icon: Heart, label: "Favourites", href: "/app" },
  { icon: MapPin, label: "Saved addresses", href: "/app" },
  { icon: Bell, label: "Notifications", href: "/app" },
  { icon: Shield, label: "Privacy", href: "/app" },
];

export default function ProfilePage() {
  const router = useRouter();
  const [confirmingSignOut, setConfirmingSignOut] = useState(false);
  return (
    <div className="space-y-4 p-3 pb-4">
      {/* Header card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C1440E] to-[#7a2a08] p-5 text-white">
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#F5A623]/25 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white/20 text-xl font-bold ring-2 ring-white/30">
            PM
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5A623]">Gold member</div>
            <div className="font-display text-lg font-bold">Priya Menon</div>
            <div className="text-[11px] opacity-90">+91 98••• 42310 · 42 visits</div>
          </div>
        </div>
        <div className="relative mt-4 grid grid-cols-3 gap-2 rounded-xl bg-white/10 p-3 text-center">
          <Stat v="4,280" k="Points" />
          <Stat v="₹1,240" k="Wallet" />
          <Stat v="Gold" k="Tier" />
        </div>
      </div>

      {/* Connected channels */}
      <div className="rounded-2xl border border-[#f1d9b3] bg-white p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
          Connected channels
        </div>
        <div className="mt-3 space-y-2">
          <ChannelRow icon={MessageCircle} label="WhatsApp" sub="+91 98••• 42310 · Connected" tint="bg-green-100 text-green-700" />
          <ChannelRow icon={Instagram} label="Instagram" sub="@priyamenon_ · Connected" tint="bg-pink-100 text-pink-700" />
          <ChannelRow icon={Mail} label="Email" sub="priya.m@example.com · Connected" tint="bg-sky-100 text-sky-700" />
          <ChannelRow icon={Phone} label="SMS" sub="+91 98••• 42310 · Opted out" tint="bg-muted text-muted-foreground" muted />
        </div>
        <div className="mt-3 rounded-lg bg-[#FFF6E8] p-2.5 text-[11px] text-[#8a6a4a]">
          We only use these to send offers and booking updates — never to call you during dinner.
        </div>
      </div>

      {/* Favourite */}
      <div className="rounded-2xl border border-[#f1d9b3] bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#FFF6E8]">
            <Heart className="h-4 w-4 text-[#C1440E]" />
          </div>
          <div className="flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a4a]">
              Your favourite
            </div>
            <div className="text-sm font-bold text-[#2a1810]">Lamb Galouti</div>
            <div className="text-[11px] text-[#8a6a4a]">Ordered 8 times in last 3 months</div>
          </div>
          <Star className="h-4 w-4 fill-[#F5A623] text-[#F5A623]" />
        </div>
      </div>

      {/* Menu */}
      <div className="overflow-hidden rounded-2xl border border-[#f1d9b3] bg-white">
        {rows.map((r, i) => (
          <Link
            key={r.label}
            href={r.href}
            className={`flex items-center gap-3 p-3.5 ${
              i < rows.length - 1 ? "border-b border-[#f1d9b3]" : ""
            } hover:bg-[#FFF6E8]`}
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#FFF6E8]">
              <r.icon className="h-4 w-4 text-[#C1440E]" />
            </div>
            <div className="flex-1 text-sm font-semibold text-[#2a1810]">{r.label}</div>
            <ChevronRight className="h-4 w-4 text-[#8a6a4a]" />
          </Link>
        ))}
      </div>

      {confirmingSignOut ? (
        <div className="rounded-2xl border border-red-200 bg-white p-4">
          <div className="text-sm font-semibold text-[#2a1810]">Sign out of Saffron House?</div>
          <div className="mt-1 text-[11px] text-[#8a6a4a]">
            Your points, wallet, and history stay safe — you can sign back in any time.
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setConfirmingSignOut(false)}
              className="rounded-xl border border-[#f1d9b3] bg-white py-2 text-xs font-semibold text-[#2a1810]"
            >
              Cancel
            </button>
            <button
              onClick={() => router.push("/login")}
              className="rounded-xl bg-red-600 py-2 text-xs font-bold text-white"
            >
              Sign out
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setConfirmingSignOut(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#f1d9b3] bg-white p-3 text-sm font-semibold text-red-600"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      )}

      <div className="text-center text-[10px] text-[#8a6a4a]">
        Saffron House v4.2.1 · Powered by FUDR
      </div>
    </div>
  );
}

function Stat({ v, k }: { v: string; k: string }) {
  return (
    <div>
      <div className="font-display text-sm font-bold">{v}</div>
      <div className="text-[9px] uppercase tracking-wider opacity-80">{k}</div>
    </div>
  );
}

function ChannelRow({
  icon: Icon,
  label,
  sub,
  tint,
  muted,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sub: string;
  tint: string;
  muted?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-xl border border-[#f1d9b3] p-2.5 ${muted ? "opacity-60" : ""}`}>
      <div className={`grid h-8 w-8 place-items-center rounded-lg ${tint}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <div className="text-[11px] font-bold text-[#2a1810]">{label}</div>
        <div className="text-[10px] text-[#8a6a4a]">{sub}</div>
      </div>
    </div>
  );
}
