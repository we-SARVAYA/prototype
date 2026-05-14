"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Banknote,
  CheckCircle2,
  ChefHat,
  Download,
  IndianRupee,
  ListOrdered,
  MapPin,
  Search,
  Smartphone,
  Store,
  Truck,
  Utensils,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { orders } from "@/lib/mock-data";
import { useScope } from "@/lib/scope";
import { cn, formatINR } from "@/lib/utils";

const OUTLET_FOR_ID: Record<string, string> = {
  o1: "Koramangala",
};

type Channel = "All" | "Dine-in" | "Swiggy" | "Zomato" | "App" | "WhatsApp";
type Tab = "Live" | "Today" | "Closed";

const CHANNELS: { id: Channel; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "All", icon: ListOrdered },
  { id: "Dine-in", icon: Store },
  { id: "Swiggy", icon: Truck },
  { id: "Zomato", icon: Truck },
  { id: "App", icon: Smartphone },
  { id: "WhatsApp", icon: Smartphone },
];

const CHANNEL_STYLE: Record<string, string> = {
  "Dine-in": "bg-amber-100 text-amber-800 border-amber-200",
  Swiggy: "bg-orange-100 text-orange-800 border-orange-200",
  Zomato: "bg-rose-100 text-rose-800 border-rose-200",
  App: "bg-primary/10 text-primary border-primary/20",
  WhatsApp: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

const STATUS_STYLE: Record<string, string> = {
  Live: "bg-rose-100 text-rose-800",
  Confirmed: "bg-sky-100 text-sky-800",
  Preparing: "bg-amber-100 text-amber-800",
  Ready: "bg-emerald-100 text-emerald-800",
  "Out for delivery": "bg-violet-100 text-violet-800",
  Delivered: "bg-secondary text-muted-foreground",
  Closed: "bg-secondary text-muted-foreground",
  Cancelled: "bg-destructive/10 text-destructive",
};

const LIVE_STATUSES = new Set(["Live", "Confirmed", "Preparing", "Ready", "Out for delivery"]);
const CLOSED_STATUSES = new Set(["Delivered", "Closed", "Cancelled"]);

export default function OrdersPage() {
  const scope = useScope();
  const scopedOutlet = scope.outletId ? OUTLET_FOR_ID[scope.outletId] : null;
  const scopedOrders = useMemo(
    () => (scopedOutlet ? orders.filter((o) => o.outlet === scopedOutlet) : orders),
    [scopedOutlet],
  );

  const [channel, setChannel] = useState<Channel>("All");
  const [tab, setTab] = useState<Tab>("Live");
  const [query, setQuery] = useState("");
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const filtered = useMemo(
    () =>
      scopedOrders.filter((o) => {
        if (channel !== "All" && o.channel !== channel) return false;
        if (tab === "Live" && !LIVE_STATUSES.has(o.status)) return false;
        if (tab === "Closed" && !CLOSED_STATUSES.has(o.status)) return false;
        if (query && !`${o.id} ${o.customer} ${o.outlet} ${o.table}`.toLowerCase().includes(query.toLowerCase()))
          return false;
        return true;
      }),
    [scopedOrders, channel, tab, query],
  );

  const live = scopedOrders.filter((o) => LIVE_STATUSES.has(o.status));
  const today = scopedOrders.filter((o) => o.status !== "Cancelled");
  const gmvToday = today.reduce((s, o) => s + o.amount, 0);
  const avgTicket = Math.round(gmvToday / Math.max(today.length, 1));
  const dineInPct = Math.round(
    (scopedOrders.filter((o) => o.channel === "Dine-in").length / Math.max(scopedOrders.length, 1)) *
      100,
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: scopedOrders.length };
    for (const c of CHANNELS) {
      if (c.id === "All") continue;
      map[c.id] = scopedOrders.filter((o) => o.channel === c.id).length;
    }
    return map;
  }, [scopedOrders]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={scopedOutlet ? `${scope.outletName} · Live Operations` : "Live Operations"}
        title={scopedOutlet ? "Your outlet's orders, every channel" : "All orders, every channel"}
        description="Dine-in, Swiggy, Zomato, your app, WhatsApp — one feed. Open any ticket to see it on the kitchen display."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setFlash(
                  `Exporting ${filtered.length} orders (${tab} • ${channel}) — CSV ready in a moment.`,
                )
              }
            >
              <Download /> Export
            </Button>
            <Button size="sm" asChild>
              <Link href="/admin/kot">
                <ChefHat /> Open KOT
              </Link>
            </Button>
          </>
        }
      />

      {flash && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>{flash}</span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Live now" value={live.length.toString()} icon={ListOrdered} accent="text-primary" />
        <Stat label="GMV today" value={formatINR(gmvToday)} icon={IndianRupee} accent="text-success" />
        <Stat label="Avg. ticket" value={formatINR(avgTicket)} icon={Banknote} />
        <Stat label="Dine-in share" value={`${dineInPct}%`} icon={Utensils} />
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-5 py-3">
          {/* Tab */}
          <div className="inline-flex rounded-md border border-border p-0.5 text-xs">
            {(["Live", "Today", "Closed"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-sm px-3 py-1 font-semibold transition-colors",
                  tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Channel chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CHANNELS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setChannel(c.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                  channel === c.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                <c.icon className="h-3 w-3" />
                {c.id}
                <span className="rounded-full bg-background/30 px-1.5 text-[10px] font-bold">
                  {counts[c.id]}
                </span>
              </button>
            ))}
          </div>

          <div className="ml-auto relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, customer, outlet"
              className="h-8 w-72 pl-8 text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Channel</th>
                <th className="px-5 py-3 font-semibold">Outlet</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 text-right font-semibold">Items</th>
                <th className="px-5 py-3 text-right font-semibold">Amount</th>
                <th className="px-5 py-3 font-semibold">Payment</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-t border-border hover:bg-secondary/30">
                  <td className="px-5 py-3 font-mono text-xs font-semibold">{o.id}</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                        CHANNEL_STYLE[o.channel] ?? "bg-muted text-muted-foreground",
                      )}
                    >
                      {o.channel}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="font-semibold">{o.outlet}</span>
                      {o.table !== "—" && (
                        <Badge variant="outline" className="text-[10px] font-normal">
                          {o.table}
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{o.customer}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs">{o.items}</td>
                  <td className="px-5 py-3 text-right font-display font-bold">
                    {formatINR(o.amount)}
                  </td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{o.payment}</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        STATUS_STYLE[o.status] ?? "bg-muted text-muted-foreground",
                      )}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-xs text-muted-foreground">
                    <div className="font-mono">{o.placedAt}</div>
                    <div className="text-[10px]">{o.elapsedMin}m ago</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No orders match these filters.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className={`font-display text-2xl font-bold ${accent ?? ""}`}>{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}
