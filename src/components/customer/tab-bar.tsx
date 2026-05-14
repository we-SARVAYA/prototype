"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Gift, ShoppingBag, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/app", icon: Home, label: "Home" },
  { href: "/app/offers", icon: Gift, label: "Offers" },
  { href: "/app/order", icon: ShoppingBag, label: "Order" },
  { href: "/app/reserve", icon: Calendar, label: "Reserve" },
  { href: "/app/profile", icon: User, label: "Profile" },
];

export function CustomerTabBar() {
  const pathname = usePathname() || "/app";
  return (
    <nav className="flex items-center justify-around border-t border-[#f1d9b3] bg-white px-2 pb-5 pt-2">
      {tabs.map((t) => {
        const active = t.href === "/app" ? pathname === "/app" : pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={cn(
              "flex w-full flex-col items-center justify-center gap-0.5 rounded-lg py-1 transition-colors",
              active ? "text-[#C1440E]" : "text-[#8a6a4a]",
            )}
          >
            <t.icon className={cn("h-5 w-5", active && "stroke-[2.5]")} />
            <span className={cn("text-[10px] font-semibold", active && "font-bold")}>{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
