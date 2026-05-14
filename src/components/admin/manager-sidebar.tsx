"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Armchair,
  ChefHat,
  FileBarChart2,
  Headphones,
  ListOrdered,
  MapPin,
  MessageSquareHeart,
  Sun,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { FudrLogo } from "@/components/brand/fudr-logo";
import { useScope } from "@/lib/scope";
import { cn } from "@/lib/utils";

const nav = [
  {
    group: "Today",
    items: [{ href: "/manager", label: "Dashboard", icon: Sun }],
  },
  {
    group: "Live",
    items: [
      { href: "/manager/tables", label: "Floor Plan", icon: Armchair },
      { href: "/manager/orders", label: "Live Orders", icon: ListOrdered },
      { href: "/manager/kot", label: "Kitchen Display", icon: ChefHat },
    ],
  },
  {
    group: "Service",
    items: [
      { href: "/manager/menu", label: "Menu (86 list)", icon: UtensilsCrossed },
      { href: "/manager/feedback", label: "Feedback", icon: MessageSquareHeart },
      { href: "/manager/aggregators", label: "Aggregator status", icon: Truck },
    ],
  },
  {
    group: "Reports",
    items: [{ href: "/manager/reports", label: "Today's reports", icon: FileBarChart2 }],
  },
];

export function ManagerSidebar() {
  const pathname = usePathname() || "";
  const scope = useScope();
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-background lg:flex">
      <div className="flex h-16 items-center border-b border-border px-5">
        <FudrLogo />
      </div>
      <div className="border-b border-border px-3 py-3">
        <div className="rounded-lg border border-border bg-secondary/40 p-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <MapPin className="h-3 w-3" /> Your outlet
          </div>
          <div className="mt-1 truncate font-display text-sm font-bold">{scope.outletName}</div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            POS + KDS connected
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        {nav.map((g) => (
          <div key={g.group} className="mb-5">
            <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {g.group}
            </div>
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const active = it.href === "/manager" ? pathname === "/manager" : pathname.startsWith(it.href);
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
            <Headphones className="h-4 w-4 text-primary" />
            <div className="text-xs font-semibold">FUDR support</div>
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            Captain on-call: 1800 1234 567 · 24×7
          </div>
        </div>
      </div>
    </aside>
  );
}
