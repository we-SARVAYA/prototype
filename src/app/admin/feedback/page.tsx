"use client";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Filter, MessageSquareHeart } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { feedbackStream as seedFeedback, feedbackTrends } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type FeedbackItem = (typeof seedFeedback)[number] & { resolved?: boolean };

const SCORE_OPTIONS = [
  { value: "1", label: "Any rating" },
  { value: "2", label: "2★ and above" },
  { value: "3", label: "3★ and above" },
  { value: "4", label: "4★ and above" },
  { value: "5", label: "5★ only" },
];

export default function FeedbackPage() {
  const [items, setItems] = useState<FeedbackItem[]>(seedFeedback);
  const [tab, setTab] = useState("live");
  const [filterOpen, setFilterOpen] = useState(false);
  const [scoreMin, setScoreMin] = useState("1");
  const [outletFilter, setOutletFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const outletOptions = useMemo(
    () => Array.from(new Set(items.map((i) => i.outlet))),
    [items],
  );
  const tagOptions = useMemo(() => Array.from(new Set(items.map((i) => i.tag))), [items]);

  const matchesFilters = (f: FeedbackItem) => {
    if (f.score < Number(scoreMin)) return false;
    if (outletFilter !== "all" && f.outlet !== outletFilter) return false;
    if (tagFilter !== "all" && f.tag !== tagFilter) return false;
    return true;
  };

  const live = items.filter((f) => !f.resolved && matchesFilters(f));
  const flagged = items.filter((f) => f.flagged && !f.resolved && matchesFilters(f));
  const resolved = items.filter((f) => f.resolved);

  const avg = items.length
    ? (items.reduce((s, f) => s + f.score, 0) / items.length).toFixed(1)
    : "—";

  const activeFilters =
    (scoreMin !== "1" ? 1 : 0) +
    (outletFilter !== "all" ? 1 : 0) +
    (tagFilter !== "all" ? 1 : 0);

  const resolve = (id: string) => {
    setItems((l) => l.map((f) => (f.id === id ? { ...f, resolved: true } : f)));
    setFlash("Marked resolved. Customer notified via WhatsApp.");
  };

  const respond = (who: string) => setFlash(`Reply window opened for ${who}.`);
  const issueCredit = (who: string) =>
    setFlash(`₹100 wallet credit issued to ${who}.`);

  const resetFilters = () => {
    setScoreMin("1");
    setOutletFilter("all");
    setTagFilter("all");
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Guest Feedback"
        title="Real-time voice of your guests"
        description="Every visit ends with a quick feedback capture. We surface trends, flag concerns, and route them to the right outlet — live."
      />

      <Dialog open={filterOpen} onOpenChange={setFilterOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter feedback</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Minimum rating</Label>
              <Select value={scoreMin} onValueChange={setScoreMin}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {SCORE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Outlet</Label>
              <Select value={outletFilter} onValueChange={setOutletFilter}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All outlets</SelectItem>
                  {outletOptions.map((o) => (
                    <SelectItem key={o} value={o}>{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Topic</Label>
              <Select value={tagFilter} onValueChange={setTagFilter}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All topics</SelectItem>
                  {tagOptions.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={resetFilters}>Reset</Button>
            <Button onClick={() => setFilterOpen(false)}>Apply</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {flash && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>{flash}</span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <KpiTile label="Avg. rating (7 days)" value={avg} suffix="/ 5" accent="text-success" />
        <KpiTile label="Responses today" value="482" delta="+18%" />
        <KpiTile label="Flagged concerns" value={flagged.length.toString()} accent="text-destructive" />
        <KpiTile label="Resolved today" value={(31 + resolved.length).toString()} delta="+5" accent="text-success" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Trends */}
        <Card className="lg:col-span-1">
          <CardContent className="p-5">
            <div className="mb-1 font-display text-base font-semibold">Sentiment by topic</div>
            <div className="text-xs text-muted-foreground">Aggregated from last 7 days</div>
            <div className="mt-4 space-y-4">
              {feedbackTrends.map((t) => (
                <div key={t.tag}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{t.tag}</span>
                    <span className="text-muted-foreground">{t.positive}% positive</span>
                  </div>
                  <div className="mt-1.5 flex h-2 overflow-hidden rounded-full">
                    <div
                      className={cn(
                        "h-full",
                        t.positive >= 80 ? "bg-success" : t.positive >= 60 ? "bg-warning" : "bg-destructive",
                      )}
                      style={{ width: `${t.positive}%` }}
                    />
                    <div className="h-full bg-secondary" style={{ width: `${t.negative}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Feed */}
        <Card className="lg:col-span-2">
          <CardContent className="p-5">
            <Tabs value={tab} onValueChange={setTab}>
              <div className="mb-4 flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="live">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                    Live feed
                  </TabsTrigger>
                  <TabsTrigger value="flagged">
                    <AlertTriangle className="mr-1.5 h-3.5 w-3.5" /> Flagged
                  </TabsTrigger>
                  <TabsTrigger value="resolved">Resolved</TabsTrigger>
                </TabsList>
                <Button variant="outline" size="sm" onClick={() => setFilterOpen(true)}>
                  <Filter /> Filter
                  {activeFilters > 0 && (
                    <Badge variant="secondary" className="ml-1.5 text-[10px]">
                      {activeFilters}
                    </Badge>
                  )}
                </Button>
              </div>
              <TabsContent value="live" className="space-y-3">
                {live.length === 0 ? (
                  <EmptyState message="No feedback matches the current filters." />
                ) : (
                  live.map((f) => (
                    <FeedbackRow
                      key={f.id}
                      f={f}
                      onRespond={() => respond(f.who)}
                      onCredit={() => issueCredit(f.who)}
                      onResolve={() => resolve(f.id)}
                    />
                  ))
                )}
              </TabsContent>
              <TabsContent value="flagged" className="space-y-3">
                {flagged.length === 0 ? (
                  <EmptyState message="No flagged feedback matches the current filters." />
                ) : (
                  flagged.map((f) => (
                    <FeedbackRow
                      key={f.id}
                      f={f}
                      action
                      onRespond={() => respond(f.who)}
                      onCredit={() => issueCredit(f.who)}
                      onResolve={() => resolve(f.id)}
                    />
                  ))
                )}
              </TabsContent>
              <TabsContent value="resolved" className="space-y-3">
                {resolved.length === 0 ? (
                  <div className="grid place-items-center rounded-lg border border-dashed p-12 text-sm text-muted-foreground">
                    31 concerns resolved today. Great job, team.
                  </div>
                ) : (
                  resolved.map((f) => <FeedbackRow key={f.id} f={f} />)
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Satisfaction loop explainer */}
      <Card className="mt-4 bg-gradient-to-br from-primary/5 to-accent/10">
        <CardContent className="grid gap-4 p-5 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <MessageSquareHeart className="h-3.5 w-3.5" /> Satisfaction loop
            </div>
            <div className="mt-1 font-display text-base font-semibold">From feedback to fix in minutes</div>
          </div>
          {[
            { n: "1", t: "Capture", d: "Automatically prompt guests after billing via SMS/WhatsApp/app." },
            { n: "2", t: "Flag", d: "Ratings ≤ 3 or keywords like 'hair', 'waited' route to outlet manager." },
            { n: "3", t: "Respond", d: "Manager apologises + issues a wallet credit — all from one tap." },
          ].map((s) => (
            <div key={s.n} className="rounded-xl border bg-card p-4">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                {s.n}
              </div>
              <div className="mt-2 text-sm font-semibold">{s.t}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{s.d}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="grid place-items-center rounded-lg border border-dashed p-12 text-sm text-muted-foreground">
      {message}
    </div>
  );
}

function KpiTile({
  label,
  value,
  suffix,
  delta,
  accent,
}: {
  label: string;
  value: string;
  suffix?: string;
  delta?: string;
  accent?: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className={cn("mt-2 font-display text-2xl font-bold", accent)}>
          {value}
          {suffix && <span className="text-sm font-semibold text-muted-foreground"> {suffix}</span>}
        </div>
        {delta && <div className="mt-1 text-xs text-success">{delta}</div>}
      </CardContent>
    </Card>
  );
}

function FeedbackRow({
  f,
  action,
  onRespond,
  onCredit,
  onResolve,
}: {
  f: FeedbackItem;
  action?: boolean;
  onRespond?: () => void;
  onCredit?: () => void;
  onResolve?: () => void;
}) {
  return (
    <div className={cn("flex gap-3 rounded-lg border border-border p-4", f.resolved && "opacity-60")}>
      <div
        className={cn(
          "grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white",
          f.score >= 4 ? "bg-success" : f.score >= 3 ? "bg-warning" : "bg-destructive",
        )}
      >
        {f.score}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{f.who}</span>
            <Badge variant="outline" className="text-[10px]">{f.outlet}</Badge>
            <Badge variant="secondary" className="font-normal text-[10px]">{f.tag}</Badge>
            {f.flagged && !f.resolved && (
              <Badge variant="destructive" className="text-[10px]">
                <AlertTriangle className="mr-1 h-3 w-3" /> Flagged
              </Badge>
            )}
            {f.resolved && (
              <Badge variant="secondary" className="text-[10px]">
                <CheckCircle2 className="mr-1 h-3 w-3" /> Resolved
              </Badge>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground">{f.time}</span>
        </div>
        <div className="mt-1 text-sm text-muted-foreground">"{f.text}"</div>
        {action && !f.resolved && (
          <div className="mt-2 flex gap-2">
            <Button size="sm" variant="outline" onClick={onRespond}>Respond</Button>
            <Button size="sm" variant="outline" onClick={onCredit}>Issue ₹100 credit</Button>
            <Button size="sm" variant="ghost" onClick={onResolve}>Mark resolved</Button>
          </div>
        )}
      </div>
    </div>
  );
}
