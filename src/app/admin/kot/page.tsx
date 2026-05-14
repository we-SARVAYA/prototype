"use client";
import { useMemo, useState } from "react";
import {
  Bell,
  ChefHat,
  CheckCheck,
  Clock,
  Filter,
  Flame,
  MapPin,
  Printer,
  RefreshCw,
  Timer,
  Utensils,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { kitchenStations, kotTickets } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Status = "new" | "preparing" | "ready" | "served";
type Ticket = (typeof kotTickets)[number] & { status: Status };

const STATUS_FLOW: Record<Status, { next: Status | null; label: string; cta: string }> = {
  new: { next: "preparing", label: "New", cta: "Start cooking" },
  preparing: { next: "ready", label: "Preparing", cta: "Mark ready" },
  ready: { next: "served", label: "Ready", cta: "Mark served" },
  served: { next: null, label: "Served", cta: "Done" },
};

const STATUS_STYLES: Record<Status, { ring: string; bg: string; chip: string; dot: string }> = {
  new: {
    ring: "border-rose-300",
    bg: "bg-rose-50",
    chip: "bg-rose-100 text-rose-800",
    dot: "bg-rose-500",
  },
  preparing: {
    ring: "border-amber-300",
    bg: "bg-amber-50",
    chip: "bg-amber-100 text-amber-800",
    dot: "bg-amber-500 animate-pulse",
  },
  ready: {
    ring: "border-emerald-300",
    bg: "bg-emerald-50",
    chip: "bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-500",
  },
  served: {
    ring: "border-border",
    bg: "bg-secondary/30",
    chip: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  },
};

type PrintJob = {
  id: string;
  ticket: string;
  station: string;
  table: string;
  qtyLines: number;
  status: "Printed" | "Queued" | "Error";
  age: string;
};

export default function KOTPage() {
  const [tickets, setTickets] = useState<Ticket[]>(kotTickets as Ticket[]);
  const [stationFilter, setStationFilter] = useState<string>("All");
  const [printerOpen, setPrinterOpen] = useState(false);

  const printerQueue = useMemo<PrintJob[]>(() => {
    const jobs: PrintJob[] = [];
    tickets.forEach((t) => {
      const byStation = new Map<string, number>();
      t.items.forEach((i) => {
        byStation.set(i.station, (byStation.get(i.station) ?? 0) + 1);
      });
      Array.from(byStation.entries()).forEach(([station, lines], idx) => {
        const status: PrintJob["status"] =
          t.status === "new"
            ? "Queued"
            : t.elapsedMin >= 18 && idx === 0
              ? "Error"
              : "Printed";
        jobs.push({
          id: `${t.id}-${station}`,
          ticket: t.id,
          station,
          table: t.table,
          qtyLines: lines,
          status,
          age: `${t.elapsedMin}m ago`,
        });
      });
    });
    return jobs;
  }, [tickets]);

  const advance = (id: string) =>
    setTickets((t) =>
      t.map((tk) => {
        if (tk.id !== id) return tk;
        const next = STATUS_FLOW[tk.status].next;
        return next ? { ...tk, status: next } : tk;
      }),
    );

  const visible = tickets.filter(
    (t) =>
      stationFilter === "All" ||
      t.items.some((i) => i.station.toLowerCase() === stationFilter.toLowerCase()),
  );

  const counts = {
    new: tickets.filter((t) => t.status === "new").length,
    preparing: tickets.filter((t) => t.status === "preparing").length,
    ready: tickets.filter((t) => t.status === "ready").length,
    served: tickets.filter((t) => t.status === "served").length,
  };

  const avgPrep = Math.round(
    tickets.filter((t) => t.status !== "new").reduce((s, t) => s + t.elapsedMin, 0) /
      Math.max(tickets.filter((t) => t.status !== "new").length, 1),
  );

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Kitchen Display System"
        title="Live KOT board"
        description="Every order, every station, every second. Tickets stream in from POS, dine-in, and aggregators in real time — no paper, no missed items."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setPrinterOpen(true)}>
              <Printer /> Open printer queue
              <Badge variant="secondary" className="ml-1.5 text-[10px]">
                {printerQueue.length}
              </Badge>
            </Button>
            <Button size="sm">
              <RefreshCw /> Refresh
            </Button>
          </>
        }
      />

      <Dialog open={printerOpen} onOpenChange={setPrinterOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Printer className="h-4 w-4" /> Printer queue
              <Badge variant="secondary" className="ml-1 text-[10px]">
                {printerQueue.length} jobs
              </Badge>
            </DialogTitle>
          </DialogHeader>
          <div className="max-h-[420px] overflow-y-auto rounded-md border border-border">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-secondary/60 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 font-semibold">Ticket</th>
                  <th className="px-4 py-2 font-semibold">Station</th>
                  <th className="px-4 py-2 font-semibold">Table</th>
                  <th className="px-4 py-2 text-right font-semibold">Lines</th>
                  <th className="px-4 py-2 font-semibold">Status</th>
                  <th className="px-4 py-2 text-right font-semibold">Age</th>
                </tr>
              </thead>
              <tbody>
                {printerQueue.map((j) => (
                  <tr key={j.id} className="border-t border-border">
                    <td className="px-4 py-2 font-display text-xs font-bold">{j.ticket}</td>
                    <td className="px-4 py-2 text-xs">{j.station}</td>
                    <td className="px-4 py-2 text-xs text-muted-foreground">{j.table}</td>
                    <td className="px-4 py-2 text-right font-mono text-xs">{j.qtyLines}</td>
                    <td className="px-4 py-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          j.status === "Printed" && "bg-success/15 text-success",
                          j.status === "Queued" && "bg-warning/15 text-[hsl(var(--warning-foreground))]",
                          j.status === "Error" && "bg-destructive/15 text-destructive",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            j.status === "Printed" && "bg-success",
                            j.status === "Queued" && "bg-warning animate-pulse",
                            j.status === "Error" && "bg-destructive",
                          )}
                        />
                        {j.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-[11px] text-muted-foreground">
                      {j.age}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Streaming from Petpooja + KDS bridge • last sync 2s ago</span>
            <Button variant="outline" size="sm" onClick={() => setPrinterOpen(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Top stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <StatusTile label="New" value={counts.new} status="new" icon={Bell} />
        <StatusTile label="Preparing" value={counts.preparing} status="preparing" icon={Flame} />
        <StatusTile label="Ready to serve" value={counts.ready} status="ready" icon={CheckCheck} />
        <StatusTile label="Served" value={counts.served} status="served" icon={Utensils} />
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold">{avgPrep}m</div>
              <div className="text-xs text-muted-foreground">Avg. ticket time</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stations filter */}
      <Card className="mt-4">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Stations
          </div>
          <button
            type="button"
            onClick={() => setStationFilter("All")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
              stationFilter === "All"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            All stations
          </button>
          {kitchenStations.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStationFilter(s.name)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                stationFilter === s.name
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground",
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", s.color)} />
              {s.name}
              <Badge variant="secondary" className="text-[10px]">
                {s.active}
              </Badge>
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> Auto-refresh • every 5s
          </div>
        </CardContent>
      </Card>

      {/* Ticket grid */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {visible.map((t) => {
          const styles = STATUS_STYLES[t.status];
          const flow = STATUS_FLOW[t.status];
          const overdue = t.elapsedMin >= 15 && t.status !== "served";
          return (
            <div
              key={t.id}
              className={cn(
                "flex flex-col rounded-xl border-2 p-4 shadow-sm transition-shadow hover:shadow-md",
                styles.ring,
                styles.bg,
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-bold tracking-tight">{t.id}</span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                        styles.chip,
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", styles.dot)} />
                      {flow.label}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span className="font-semibold text-foreground">{t.table}</span>
                    <span>•</span>
                    <span>{t.server}</span>
                  </div>
                </div>
                <div
                  className={cn(
                    "flex flex-col items-end rounded-md px-2 py-1 font-mono text-xs",
                    overdue ? "bg-rose-500 text-white" : "bg-background text-foreground",
                  )}
                >
                  <span className="font-display text-lg font-bold leading-none">{t.elapsedMin}m</span>
                  <span className="text-[9px] opacity-80">{t.placedAt}</span>
                </div>
              </div>

              <div className="my-3 h-px bg-border" />

              <ul className="space-y-2">
                {t.items.map((it, i) => (
                  <li key={i} className="rounded-md bg-background/70 px-2.5 py-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-display text-sm font-bold">{it.qty}×</span>
                          <span className="truncate text-sm font-semibold">{it.name}</span>
                        </div>
                        {it.note && (
                          <div className="mt-0.5 truncate text-[11px] italic text-amber-700">
                            ↳ {it.note}
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="shrink-0 font-normal">
                        {it.station}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-center gap-2">
                <Button
                  size="sm"
                  variant={t.status === "served" ? "outline" : "default"}
                  className="flex-1"
                  disabled={!flow.next}
                  onClick={() => advance(t.id)}
                >
                  {flow.cta}
                </Button>
                <Button variant="ghost" size="sm" aria-label="Print">
                  <Printer className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {visible.length === 0 && (
        <Card className="mt-4">
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <ChefHat className="h-8 w-8 text-muted-foreground" />
            <div className="font-display text-base font-semibold">No tickets at this station</div>
            <div className="text-xs text-muted-foreground">
              Switch stations or wait — new orders will appear here automatically.
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatusTile({
  label,
  value,
  status,
  icon: Icon,
}: {
  label: string;
  value: number;
  status: Status;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const s = STATUS_STYLES[status];
  return (
    <Card className={cn("border-2", s.ring, s.bg)}>
      <CardContent className="flex items-center gap-4 p-5">
        <div className={cn("grid h-11 w-11 place-items-center rounded-xl", s.chip)}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display text-2xl font-bold">{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}
