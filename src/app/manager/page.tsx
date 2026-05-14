"use client";
import Link from "next/link";
import {
  AlertTriangle,
  Armchair,
  CalendarPlus,
  CircleDollarSign,
  Crown,
  Download,
  Flame,
  ListOrdered,
  MessageSquareHeart,
  Receipt,
  Sparkles,
  Sun,
  Timer,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  aggregatorIssues,
  aggregatorOutlets,
  feedbackStream,
  floorSections,
  kotTickets,
  reservations,
  stationPrepTimes,
} from "@/lib/mock-data";
import { useScope } from "@/lib/scope";
import { cn, formatINR } from "@/lib/utils";

export default function ManagerDashboard() {
  const scope = useScope();

  const allTables = floorSections.flatMap((s) => s.tables);
  const occupied = allTables.filter((t) => t.status !== "blank").length;
  const seats = allTables.filter((t) => t.status !== "blank").reduce((s, t) => s + t.capacity, 0);
  const totalSeats = allTables.reduce((s, t) => s + t.capacity, 0);
  const champions = allTables.filter(
    (t) => t.status !== "blank" && "tier" in t && t.tier === "Platinum VIP",
  ).length;
  const kotPending = kotTickets.filter((k) => k.status === "new" || k.status === "preparing").length;
  const upcomingRes = reservations.filter((r) => r.status !== "Seated").length;

  // Synthesize today's revenue + covers from running tables (deterministic for the prototype)
  const revenueToday = 184000;
  const coversToday = 318;
  const avgTicket = Math.round(revenueToday / Math.max(coversToday, 1));

  const flagged = feedbackStream.filter((f) => f.flagged).slice(0, 2);
  const koramangalaIssues = aggregatorIssues.filter((i) => i.outlet === "Koramangala");
  const koramangalaAgg = aggregatorOutlets.find((a) => a.outlet === "Koramangala");

  const stationsAtRisk = stationPrepTimes.filter((s) => s.avg > s.target);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Today · 1:42 PM"
        title={`Hi ${scope.userName.split(" ")[0]} — your shift, at a glance`}
        description="Everything you need to run the floor for the next four hours: live tables, what's on the pass, who needs a recovery, and what to print at end of shift."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download /> Z-report
            </Button>
            <Button size="sm" asChild>
              <Link href="/manager/orders">
                <ListOrdered className="h-3.5 w-3.5" /> All orders
              </Link>
            </Button>
          </>
        }
      />

      {/* Today summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Revenue today" value={formatINR(revenueToday)} icon={CircleDollarSign} accent="text-success" />
        <Stat label="Covers" value={coversToday.toString()} icon={Users} />
        <Stat label="Avg. ticket" value={formatINR(avgTicket)} icon={Receipt} />
        <Stat
          label="Tables occupied"
          value={`${occupied}/${allTables.length}`}
          icon={Armchair}
          accent="text-primary"
          sub={`${seats} of ${totalSeats} seats in use`}
        />
      </div>

      {/* Live ops grid */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Floor + KOT pulse */}
        <Card className="lg:col-span-2">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-primary" />
                <span className="font-display text-sm font-semibold">Live pulse</span>
              </div>
              <Badge variant="outline" className="text-[10px]">Auto-refresh · 5s</Badge>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              <PulseTile
                label="On the pass"
                value={kotPending}
                icon={Flame}
                tone={kotPending > 4 ? "warn" : "neutral"}
                href="/manager/kot"
              />
              <PulseTile
                label="VIPs seated"
                value={champions}
                icon={Crown}
                tone={champions > 0 ? "vip" : "neutral"}
                href="/manager/tables"
              />
              <PulseTile
                label="Reservations next 2h"
                value={upcomingRes}
                icon={CalendarPlus}
                tone="neutral"
                href="/manager/tables"
              />
              <PulseTile
                label="Flagged feedback"
                value={flagged.length}
                icon={MessageSquareHeart}
                tone={flagged.length > 0 ? "danger" : "neutral"}
                href="/manager/feedback"
              />
            </div>

            {/* Stations strip */}
            <div className="mt-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Timer className="h-3 w-3" /> Station prep times — today
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {stationPrepTimes.map((s) => {
                  const ok = s.avg <= s.target;
                  const pct = Math.min(100, Math.round((s.avg / s.p90) * 100));
                  return (
                    <div key={s.station} className="rounded-lg border border-border bg-background p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">{s.station}</span>
                        <span className={cn("font-mono", ok ? "text-success" : "text-rose-600")}>
                          {s.avg}m / target {s.target}m
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                        <div
                          className={cn("h-full rounded-full", ok ? "bg-success" : "bg-rose-500")}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {stationsAtRisk.length > 0 && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <div className="font-semibold text-amber-900">
                    {stationsAtRisk.map((s) => s.station).join(", ")} over target
                  </div>
                  <div className="mt-0.5 text-muted-foreground">
                    Either pull a hand from another station or 86 the slow movers — guest waits at
                    risk.
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recovery / VIP nudges */}
        <Card className="bg-gradient-to-br from-violet-500/10 via-primary/10 to-accent/10">
          <CardContent className="p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span className="font-display text-sm font-semibold">What FUDR sees</span>
            </div>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="rounded-lg border border-violet-200 bg-background/70 p-3">
                <div className="flex items-center gap-1.5">
                  <Crown className="h-3.5 w-3.5 text-violet-600" />
                  <span className="font-semibold">Vikram T. — Platinum VIP</span>
                </div>
                <div className="mt-1 text-muted-foreground">
                  Just sat at <span className="font-mono">T-5</span>. 72 visits. Favourite: Dum
                  Biryani. Comp a starter?
                </div>
                <div className="mt-2 flex gap-1.5">
                  <Button size="sm" className="h-7 px-2 text-xs">
                    Send to chef
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                    Dismiss
                  </Button>
                </div>
              </li>
              {flagged.map((f) => (
                <li key={f.id} className="rounded-lg border border-rose-200 bg-background/70 p-3">
                  <div className="flex items-center gap-1.5">
                    <MessageSquareHeart className="h-3.5 w-3.5 text-rose-600" />
                    <span className="font-semibold">{f.who} · {f.score}★ · {f.tag}</span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-muted-foreground">{f.text}</div>
                  <div className="mt-2 flex gap-1.5">
                    <Button size="sm" className="h-7 px-2 text-xs">
                      Reply
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      Escalate
                    </Button>
                  </div>
                </li>
              ))}
              <li className="rounded-lg border border-emerald-200 bg-background/70 p-3">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="font-semibold">Mango Lassi velocity ↑18.6%</span>
                </div>
                <div className="mt-1 text-muted-foreground">
                  Push as combo upsell on tables seated next.
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Reservations */}
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <CalendarPlus className="h-4 w-4 text-muted-foreground" />
              <span className="font-display text-sm font-semibold">Next 4 reservations</span>
            </div>
            <Link href="/manager/tables" className="text-xs text-primary hover:underline">
              View floor →
            </Link>
          </div>
          <div className="divide-y divide-border">
            {reservations.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center justify-between px-5 py-3 text-xs">
                <div className="min-w-0">
                  <div className="font-semibold">{r.name}</div>
                  <div className="mt-0.5 truncate text-muted-foreground">
                    {r.guests} guests · {r.note}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-mono font-semibold">{r.time}</div>
                  <div className="text-[10px] text-muted-foreground">{r.table}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Aggregator status */}
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span className="font-display text-sm font-semibold">Aggregator status</span>
            </div>
            <Link href="/manager/aggregators" className="text-xs text-primary hover:underline">
              Details →
            </Link>
          </div>
          <CardContent className="space-y-2 p-4">
            {koramangalaAgg && (
              <>
                <AggRow platform="Swiggy" data={koramangalaAgg.swiggy} tone="orange" />
                <AggRow platform="Zomato" data={koramangalaAgg.zomato} tone="rose" />
              </>
            )}
            {koramangalaIssues.length > 0 && (
              <div className="rounded-md bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-900">
                {koramangalaIssues.length} active issue{koramangalaIssues.length > 1 ? "s" : ""}
              </div>
            )}
          </CardContent>
        </Card>

        {/* End-of-shift */}
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-muted-foreground" />
              <span className="font-display text-sm font-semibold">End of shift</span>
            </div>
            <Badge variant="outline" className="text-[10px]">11:30 PM</Badge>
          </div>
          <CardContent className="space-y-3 p-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Z-report</span>
              <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                <Download className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Cash drawer reconciliation</span>
              <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                Open
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Wastage / 86 log</span>
              <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                Log entry
              </Button>
            </div>
            <div className="rounded-md bg-secondary/50 p-2.5 text-[11px] text-muted-foreground">
              Auto-generated and emailed to brand admin at <span className="font-mono">11:30 PM</span>.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  accent,
  sub,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
  sub?: string;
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
          {sub && <div className="mt-0.5 text-[10px] text-muted-foreground">{sub}</div>}
        </div>
      </CardContent>
    </Card>
  );
}

function PulseTile({
  label,
  value,
  icon: Icon,
  tone,
  href,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  tone: "neutral" | "warn" | "danger" | "vip";
  href: string;
}) {
  const tones = {
    neutral: "bg-secondary/40 text-foreground",
    warn: "bg-amber-50 text-amber-900 ring-1 ring-amber-200",
    danger: "bg-rose-50 text-rose-900 ring-1 ring-rose-200",
    vip: "bg-violet-50 text-violet-900 ring-1 ring-violet-200",
  };
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col gap-1 rounded-lg p-3 transition-shadow hover:shadow-md",
        tones[tone],
      )}
    >
      <div className="flex items-center justify-between">
        <Icon className="h-4 w-4" />
        <span className="font-display text-2xl font-bold leading-none">{value}</span>
      </div>
      <div className="text-[11px] font-semibold">{label}</div>
    </Link>
  );
}

function AggRow({
  platform,
  data,
  tone,
}: {
  platform: string;
  data: { online: boolean; missing: number; rating: number; lastSync: string };
  tone: "orange" | "rose";
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg border-2 p-2.5",
        tone === "orange" ? "border-orange-200 bg-orange-50/60" : "border-rose-200 bg-rose-50/60",
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
            tone === "orange" ? "bg-orange-100 text-orange-800" : "bg-rose-100 text-rose-800",
          )}
        >
          {platform}
        </span>
        {data.online ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
            Online
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
            Offline
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span>{data.rating} ★</span>
        {data.missing > 0 && <span className="text-rose-600">{data.missing} missing</span>}
        <span>· {data.lastSync}</span>
      </div>
    </div>
  );
}
