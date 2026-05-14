"use client";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  IndianRupee,
  Image as ImageIcon,
  RefreshCw,
  Truck,
  TrendingUp,
  Wifi,
  WifiOff,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { aggregatorIssues as seedIssues, aggregatorOutlets } from "@/lib/mock-data";
import { useScope } from "@/lib/scope";
import { cn, formatINR } from "@/lib/utils";

type Issue = (typeof seedIssues)[number];

const OUTLET_FOR_ID: Record<string, string> = { o1: "Koramangala" };

type Platform = "swiggy" | "zomato";

const PLATFORM_META: Record<Platform, { name: string; ring: string; chip: string; bg: string }> = {
  swiggy: {
    name: "Swiggy",
    ring: "border-orange-300",
    chip: "bg-orange-100 text-orange-800",
    bg: "bg-orange-50/60",
  },
  zomato: {
    name: "Zomato",
    ring: "border-rose-300",
    chip: "bg-rose-100 text-rose-800",
    bg: "bg-rose-50/60",
  },
};

const SEV_STYLE: Record<string, string> = {
  high: "border-rose-300 bg-rose-50",
  med: "border-amber-300 bg-amber-50",
  low: "border-sky-300 bg-sky-50",
};
const SEV_CHIP: Record<string, string> = {
  high: "bg-rose-500 text-white",
  med: "bg-amber-500 text-white",
  low: "bg-sky-500 text-white",
};

export default function AggregatorsPage() {
  const scope = useScope();
  const scopedOutletName = scope.outletId ? OUTLET_FOR_ID[scope.outletId] : null;
  const visibleOutlets = useMemo(
    () =>
      scopedOutletName
        ? aggregatorOutlets.filter((o) => o.outlet === scopedOutletName)
        : aggregatorOutlets,
    [scopedOutletName],
  );
  const [issues, setIssues] = useState<Issue[]>(seedIssues);
  const visibleIssues = useMemo(
    () =>
      scopedOutletName ? issues.filter((i) => i.outlet === scopedOutletName) : issues,
    [scopedOutletName, issues],
  );

  const [platform, setPlatform] = useState<Platform | "both">("both");
  const [flash, setFlash] = useState<string | null>(null);
  const [syncedAt, setSyncedAt] = useState("2m ago");

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const syncNow = () => {
    setSyncedAt("just now");
    setFlash("Sync triggered — Swiggy + Zomato menus refreshed across all outlets.");
  };

  const autoFixAll = () => {
    const n = visibleIssues.length;
    if (n === 0) return;
    setIssues((l) => l.filter((i) => !visibleIssues.some((v) => v.id === i.id)));
    setFlash(`Auto-fixed ${n} issue${n === 1 ? "" : "s"} — reuploaded items, synced hours, repriced.`);
  };

  const resolveIssue = (id: string) => {
    setIssues((l) => l.filter((i) => i.id !== id));
    setFlash("Issue resolved and logged.");
  };

  const snoozeIssue = (id: string) => {
    setIssues((l) => l.filter((i) => i.id !== id));
    setFlash("Issue snoozed for 1 hour.");
  };

  const totals = useMemo(() => {
    const all = visibleOutlets;
    const swiggyOnline = all.filter((o) => o.swiggy.online).length;
    const zomatoOnline = all.filter((o) => o.zomato.online).length;
    const missing = all.reduce((s, o) => s + o.swiggy.missing + o.zomato.missing, 0);
    const offline = all.length * 2 - swiggyOnline - zomatoOnline;
    const lostGmvHr = offline * 9000;
    return { swiggyOnline, zomatoOnline, missing, offline, lostGmvHr, count: all.length };
  }, [visibleOutlets]);

  const filteredIssues =
    platform === "both"
      ? visibleIssues
      : visibleIssues.filter((i) => i.platform.toLowerCase() === platform);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={scopedOutletName ? `${scope.outletName} · Aggregator Health` : "Aggregator Health"}
        title={
          scopedOutletName
            ? "Your outlet on Swiggy & Zomato"
            : "Swiggy & Zomato — every outlet, every issue"
        }
        description="Most chains lose lakhs a month to silent aggregator failures. FUDR catches outages, missing items, stale prices, and image gaps the moment they happen."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={syncNow}>
              <RefreshCw /> Sync now
            </Button>
            <Button size="sm" onClick={autoFixAll} disabled={visibleIssues.length === 0}>
              <CheckCircle2 /> Auto-fix all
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
        <Stat
          label="Swiggy online"
          value={`${totals.swiggyOnline}/${totals.count}`}
          icon={Wifi}
          accent={totals.swiggyOnline === totals.count ? "text-success" : "text-rose-600"}
        />
        <Stat
          label="Zomato online"
          value={`${totals.zomatoOnline}/${totals.count}`}
          icon={Wifi}
          accent={totals.zomatoOnline === totals.count ? "text-success" : "text-rose-600"}
        />
        <Stat label="Items missing" value={totals.missing.toString()} icon={ImageIcon} />
        <Stat
          label="Lost GMV / hr (est.)"
          value={formatINR(totals.lostGmvHr)}
          icon={IndianRupee}
          accent="text-rose-600"
        />
      </div>

      {/* Platform toggle */}
      <div className="mt-4 flex items-center gap-1.5">
        {(["both", "swiggy", "zomato"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPlatform(p)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold capitalize transition-colors",
              platform === p
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            {p === "both" ? "Both platforms" : p}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* Outlet matrix */}
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span className="font-display text-sm font-semibold">Outlet × platform matrix</span>
              <Badge variant="outline" className="font-normal">
                {visibleOutlets.length} outlet{visibleOutlets.length === 1 ? "" : "s"}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> Synced {syncedAt}
            </div>
          </div>

          <div className="divide-y divide-border">
            {visibleOutlets.map((o) => (
              <div key={o.id} className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-[180px_1fr_1fr]">
                <div>
                  <div className="font-semibold">{o.outlet}</div>
                  <div className="text-xs text-muted-foreground">{o.city}</div>
                </div>
                {(["swiggy", "zomato"] as const).map((p) => {
                  if (platform !== "both" && platform !== p) {
                    return <div key={p} className="hidden md:block" aria-hidden />;
                  }
                  const data = o[p];
                  const meta = PLATFORM_META[p];
                  return (
                    <div
                      key={p}
                      className={cn(
                        "rounded-lg border-2 p-3",
                        meta.ring,
                        meta.bg,
                        !data.online && "ring-2 ring-rose-200",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                            meta.chip,
                          )}
                        >
                          {meta.name}
                        </span>
                        {data.online ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            <Wifi className="h-2.5 w-2.5" /> Online
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            <WifiOff className="h-2.5 w-2.5" /> Offline
                          </span>
                        )}
                      </div>
                      <div className="mt-2 grid grid-cols-4 gap-2 text-center text-xs">
                        <Metric label="Rating" value={`${data.rating} ★`} />
                        <Metric
                          label="Missing"
                          value={data.missing.toString()}
                          accent={data.missing > 0 ? "text-rose-600" : ""}
                        />
                        <Metric
                          label="Δ price"
                          value={`${data.priceVar}%`}
                          accent={data.priceVar > 15 ? "text-rose-600" : data.priceVar > 10 ? "text-amber-600" : ""}
                        />
                        <Metric label="Comm." value={`${data.commission}%`} />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                        <span>Sync: {data.lastSync}</span>
                        {!data.hoursOk && (
                          <span className="inline-flex items-center gap-1 text-amber-700">
                            <AlertTriangle className="h-3 w-3" /> Hours mismatch
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Card>

        {/* Issues feed */}
        <Card>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span className="font-display text-sm font-semibold">Active issues</span>
              <Badge variant="outline" className="font-normal">
                {filteredIssues.length}
              </Badge>
            </div>
          </div>
          <div className="divide-y divide-border">
            {filteredIssues.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
                <CheckCircle2 className="h-7 w-7 text-success" />
                <div className="font-display text-sm font-semibold">All clear</div>
                <div className="text-xs text-muted-foreground">
                  No active aggregator issues. We'll page you the moment something breaks.
                </div>
              </div>
            )}
            {filteredIssues.map((i) => (
              <div key={i.id} className={cn("border-l-4 p-4", SEV_STYLE[i.severity])}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                          SEV_CHIP[i.severity],
                        )}
                      >
                        {i.severity}
                      </span>
                      <Badge variant="outline" className="text-[10px]">
                        {i.platform}
                      </Badge>
                      <span className="text-xs font-semibold">{i.outlet}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold">{i.title}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3" />
                      {i.impact}
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] text-muted-foreground">{i.since}</span>
                </div>
                <div className="mt-2.5 flex gap-2">
                  <Button
                    size="sm"
                    className="h-7 px-2 text-xs"
                    onClick={() => resolveIssue(i.id)}
                  >
                    Resolve
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs"
                    onClick={() => snoozeIssue(i.id)}
                  >
                    Snooze
                  </Button>
                </div>
              </div>
            ))}
          </div>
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

function Metric({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-md bg-background/70 px-1.5 py-1">
      <div className={`font-display text-sm font-bold ${accent ?? ""}`}>{value}</div>
      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
