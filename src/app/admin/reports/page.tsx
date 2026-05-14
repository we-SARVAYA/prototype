"use client";
import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  CircleDollarSign,
  Download,
  FileBarChart2,
  FileText,
  Receipt,
  Send,
  Shuffle,
  Sparkles,
  Timer,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sparkline } from "@/components/sparkline";
import {
  reportItemVelocity,
  reports as seedReports,
  stationPrepTimes,
  visitsTrend,
} from "@/lib/mock-data";
import { cn, formatINR } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  receipt: Receipt,
  trending: TrendingUp,
  timer: Timer,
  wallet: Wallet,
  file: FileText,
  shuffle: Shuffle,
  send: Send,
  users: Users,
};

const FREQUENCIES = [
  "Daily • 9 AM",
  "Daily • 11:30 PM",
  "Weekly • Mon 9 AM",
  "Weekly • Fri 5 PM",
  "Monthly • 1st",
] as const;

type Report = (typeof seedReports)[number];

export default function ReportsPage() {
  const totalSales = visitsTrend[visitsTrend.length - 1]?.revenue ?? 0;
  const [reports, setReports] = useState<Report[]>(seedReports);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleReport, setScheduleReport] = useState<string>(reports[0]?.id ?? "");
  const [scheduleFreq, setScheduleFreq] = useState<string>(FREQUENCIES[0]);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2400);
    return () => clearTimeout(t);
  }, [flash]);

  const runNow = (id: string) => {
    const r = reports.find((x) => x.id === id);
    setReports((l) => l.map((x) => (x.id === id ? { ...x, lastRun: "Just now" } : x)));
    if (r) setFlash(`Running ${r.name} — you'll get the file in your inbox.`);
  };

  const download = (id: string) => {
    const r = reports.find((x) => x.id === id);
    if (r) setFlash(`Downloading ${r.name} (${r.format}).`);
  };

  const exportAll = () =>
    setFlash(`Exporting ${reports.length} reports as a single bundle (CSV + PDF + XLSX).`);

  const saveSchedule = () => {
    const r = reports.find((x) => x.id === scheduleReport);
    setReports((l) =>
      l.map((x) => (x.id === scheduleReport ? { ...x, scheduled: scheduleFreq } : x)),
    );
    if (r) setFlash(`${r.name} scheduled • ${scheduleFreq}`);
    setScheduleOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Reports & Exports"
        title="What owners check every morning"
        description="Schedule, run, or download — Z-reports, item velocity, prep times, loyalty liability, GST, and aggregator reconciliation. CSV, PDF, XLSX, GSTN-ready JSON."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setScheduleOpen(true)}>
              <Calendar /> Schedule
            </Button>
            <Button size="sm" onClick={exportAll}>
              <Download /> Export all
            </Button>
          </>
        }
      />

      <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule a report</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Report</Label>
              <Select value={scheduleReport} onValueChange={setScheduleReport}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {reports.map((r) => (
                    <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Frequency</Label>
              <Select value={scheduleFreq} onValueChange={setScheduleFreq}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {FREQUENCIES.map((f) => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p className="text-xs text-muted-foreground">
              Reports are emailed to the workspace owners and saved to the exports archive.
            </p>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setScheduleOpen(false)}>Cancel</Button>
            <Button onClick={saveSchedule}>Save schedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {flash && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>{flash}</span>
        </div>
      )}

      {/* Highlight strip */}
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Sales (this month)" value={formatINR(totalSales)} icon={CircleDollarSign} accent="text-success" />
        <Stat label="Reports available" value={reports.length.toString()} icon={FileBarChart2} />
        <Stat label="Scheduled exports" value={reports.length.toString()} icon={Calendar} />
        <Stat label="Last GST filing" value="Apr 2026" icon={FileText} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_400px]">
        {/* Left: report library */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <FileBarChart2 className="h-3.5 w-3.5" />
            Report library
          </div>
          {reports.map((r) => {
            const Icon = ICONS[r.icon] ?? FileText;
            return (
              <Card key={r.id} className="transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="font-display text-sm font-bold">{r.name}</div>
                      <Badge variant="outline" className="text-[10px] font-normal">
                        {r.format}
                      </Badge>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{r.desc}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                      <span>Last run: <span className="font-mono">{r.lastRun}</span></span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {r.scheduled}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <Button variant="outline" size="sm" onClick={() => runNow(r.id)}>
                      Run now
                    </Button>
                    <Button size="sm" onClick={() => download(r.id)} aria-label="Download">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Right: previews */}
        <div className="space-y-4">
          {/* Item velocity preview */}
          <Card>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="font-display text-sm font-semibold">Item velocity</span>
              </div>
              <Badge variant="secondary" className="text-[10px]">Last 30 days</Badge>
            </div>
            <CardContent className="space-y-2 p-4">
              {reportItemVelocity.slice(0, 6).map((it) => {
                const up = it.trend > 0;
                return (
                  <div key={it.item} className="flex items-center gap-3 rounded-md px-1 py-1 text-xs">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-secondary font-mono text-[10px] font-bold">
                      {it.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{it.item}</div>
                      <div className="text-[10px] text-muted-foreground">
                        {it.sold.toLocaleString("en-IN")} sold
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono">{formatINR(it.revenue)}</div>
                      <div className={cn("text-[10px] font-semibold", up ? "text-success" : "text-rose-600")}>
                        {up ? "+" : ""}
                        {it.trend.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
              <Button variant="ghost" size="sm" className="w-full">
                Open full report →
              </Button>
            </CardContent>
          </Card>

          {/* Station prep times */}
          <Card>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-primary" />
                <span className="font-display text-sm font-semibold">Station prep times</span>
              </div>
              <Badge variant="secondary" className="text-[10px]">Today</Badge>
            </div>
            <CardContent className="space-y-3 p-4">
              {stationPrepTimes.map((s) => {
                const onTarget = s.avg <= s.target;
                const pct = Math.min(100, Math.round((s.avg / s.p90) * 100));
                return (
                  <div key={s.station}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">{s.station}</span>
                      <span className={cn("font-mono", onTarget ? "text-success" : "text-rose-600")}>
                        {s.avg}m avg • p90 {s.p90}m
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          onTarget ? "bg-success" : "bg-rose-500",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground">
                      Target {s.target}m • {s.tickets.toLocaleString("en-IN")} tickets
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Sales sparkline */}
          <Card>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <CircleDollarSign className="h-4 w-4 text-success" />
                <span className="font-display text-sm font-semibold">Revenue trend</span>
              </div>
              <Badge variant="secondary" className="text-[10px]">6 months</Badge>
            </div>
            <CardContent className="p-4">
              <Sparkline
                data={visitsTrend.map((v) => v.revenue)}
                width={340}
                height={70}
                stroke="hsl(var(--success))"
              />
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Apr 2026</span>
                <span className="font-display font-bold">{formatINR(totalSales)}</span>
              </div>
            </CardContent>
          </Card>

          {/* AI summary */}
          <Card className="bg-gradient-to-br from-primary/5 to-accent/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-display text-sm font-semibold">AI weekly digest</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                <li>• Mango Lassi velocity up <span className="font-semibold text-success">+18.6%</span> — push as combo upsell.</li>
                <li>• Curry station avg <span className="font-semibold text-rose-600">11.2m</span> — over 12m target on weekends.</li>
                <li>• Whitefield Swiggy lost ~<span className="font-semibold">₹84K</span> this week to outages.</li>
                <li>• Loyalty liability up <span className="font-semibold">₹2.1L</span> — wallet load bonus is doing its job.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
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
