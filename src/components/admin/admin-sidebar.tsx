"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Armchair,
  BarChart3,
  Building2,
  ChefHat,
  CircleDollarSign,
  FileBarChart2,
  Gift,
  LayoutGrid,
  ListOrdered,
  MessageSquareHeart,
  Rocket,
  Send,
  Settings,
  Shuffle,
  Smartphone,
  Sparkles,
  Truck,
  UtensilsCrossed,
  Users,
  Zap,
} from "lucide-react";
import { FudrLogo } from "@/components/brand/fudr-logo";
import { cn } from "@/lib/utils";

const nav = [
  { group: "Overview", items: [{ href: "/admin", label: "Insights", icon: BarChart3 }] },
  {
    group: "Engage",
    items: [
      { href: "/admin/loyalty", label: "Loyalty Engine", icon: Gift },
      { href: "/admin/campaigns", label: "Campaigns", icon: Send },
      { href: "/admin/journeys", label: "Connected Journeys", icon: Shuffle },
      { href: "/admin/rewards", label: "Automated Rewards", icon: Zap },
    ],
  },
  {
    group: "Guests",
    items: [
      { href: "/admin/personas", label: "Personas", icon: Users },
      { href: "/admin/customers", label: "Customers", icon: Users },
      { href: "/admin/feedback", label: "Feedback", icon: MessageSquareHeart },
    ],
  },
  {
    group: "Menu & Kitchen",
    items: [
      { href: "/admin/categories", label: "Categories", icon: LayoutGrid },
      { href: "/admin/menu", label: "Menu Items", icon: UtensilsCrossed },
      { href: "/admin/modifiers", label: "Modifiers & Combos", icon: Sparkles },
      { href: "/admin/kot", label: "Kitchen Display", icon: ChefHat },
    ],
  },
  {
    group: "Operations",
    items: [
      { href: "/admin/tables", label: "Floor Plan", icon: Armchair },
      { href: "/admin/orders", label: "Live Orders", icon: ListOrdered },
      { href: "/admin/aggregators", label: "Aggregators", icon: Truck },
      { href: "/admin/outlets", label: "Outlets & POS", icon: Building2 },
      { href: "/admin/wallet", label: "Wallet & VIP", icon: CircleDollarSign },
      { href: "/admin/app-preview", label: "App Preview", icon: Smartphone },
    ],
  },
  {
    group: "Insights",
    items: [{ href: "/admin/reports", label: "Reports & Exports", icon: FileBarChart2 }],
  },
  {
    group: "System",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

export function AdminSidebar() {
  const pathname = usePathname() || "";
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-background lg:flex">
      <div className="flex h-16 items-center border-b border-border px-5">
        <FudrLogo />
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        {nav.map((g) => (
          <div key={g.group} className="mb-5">
            <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {g.group}
            </div>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const active = it.href === "/admin" ? pathname === "/admin" : pathname.startsWith(it.href);
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      className={cn(
                        "group flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      )}
                    >
                      <it.icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                        )}
                      />
                      <span className="truncate">{it.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border p-3">
        <div className="rounded-lg bg-gradient-to-br from-primary/10 to-accent/15 p-3">
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-primary" />
            <div className="text-xs font-semibold">Monsoon Menu launch</div>
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            3 campaigns scheduled, launching May 1.
          </div>
        </div>
      </div>
    </aside>
  );
}
