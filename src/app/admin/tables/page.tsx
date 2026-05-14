"use client";
import { useEffect, useMemo, useState } from "react";
import {
  ArmchairIcon,
  Bell,
  CalendarPlus,
  CheckCircle2,
  Crown,
  Eye,
  Heart,
  Layers,
  Plus,
  Printer,
  RefreshCw,
  Sparkles,
  Truck,
  Users,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { floorSections, reservations as seedReservations, type TableStatus } from "@/lib/mock-data";
import { useScope } from "@/lib/scope";
import { cn, formatINR } from "@/lib/utils";

type Reservation = (typeof seedReservations)[number];

const emptyResDraft = {
  name: "",
  phone: "",
  guests: "2",
  time: "",
  table: "—",
  note: "",
  tier: "none",
};

type Mode = "Dine-in" | "Takeaway" | "Delivery";

const STATUS_META: Record<
  TableStatus,
  { label: string; bg: string; ring: string; chip: string; dot: string }
> = {
  blank: {
    label: "Blank",
    bg: "bg-card",
    ring: "border-dashed border-border",
    chip: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  },
  running: {
    label: "Running",
    bg: "bg-sky-50",
    ring: "border-sky-300",
    chip: "bg-sky-100 text-sky-800",
    dot: "bg-sky-500",
  },
  "kot-pending": {
    label: "KOT pending",
    bg: "bg-amber-50",
    ring: "border-amber-300",
    chip: "bg-amber-100 text-amber-800",
    dot: "bg-amber-500 animate-pulse",
  },
  "kot-printed": {
    label: "KOT printed",
    bg: "bg-emerald-50",
    ring: "border-emerald-300",
    chip: "bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-500",
  },
  paid: {
    label: "Paid",
    bg: "bg-orange-50",
    ring: "border-orange-300",
    chip: "bg-orange-100 text-orange-800",
    dot: "bg-orange-500",
  },
};

const TIER_COLOR: Record<string, string> = {
  "Platinum VIP": "bg-violet-500",
  Gold: "bg-amber-400",
  Silver: "bg-zinc-400",
  Bronze: "bg-amber-700",
};

const RES_STATUS_STYLE: Record<string, string> = {
  Seated: "bg-emerald-100 text-emerald-800",
  Confirmed: "bg-sky-100 text-sky-800",
  Waitlist: "bg-amber-100 text-amber-800",
};

export default function TablesPage() {
  const scope = useScope();
  const [mode, setMode] = useState<Mode>("Dine-in");
  const [selected, setSelected] = useState<{ section: string; num: number } | null>(null);
  const [list, setList] = useState<Reservation[]>(seedReservations);
  const [resOpen, setResOpen] = useState(false);
  const [resDraft, setResDraft] = useState(emptyResDraft);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const allTables = floorSections.flatMap((s) => s.tables);
  const occupied = allTables.filter((t) => t.status !== "blank").length;
  const totalCapacity = allTables.reduce((s, t) => s + t.capacity, 0);
  const champions = allTables.filter(
    (t) => t.status !== "blank" && "tier" in t && t.tier === "Platinum VIP",
  ).length;
  const pendingKot = allTables.filter((t) => t.status === "kot-pending").length;
  const upcomingRes = list.filter((r) => r.status !== "Seated").length;

  const tableOptions = useMemo(() => allTables.map((t) => `T-${t.num}`), [allTables]);

  const selectedTable = useMemo(() => {
    if (!selected) return null;
    const section = floorSections.find((s) => s.id === selected.section);
    const t = section?.tables.find((x) => x.num === selected.num);
    if (!section || !t) return null;
    return { section, t };
  }, [selected]);

  const addReservation = () => {
    if (!resDraft.name.trim() || !resDraft.time.trim()) return;
    setList((l) => [
      ...l,
      {
        id: `rs-${Date.now()}`,
        name: resDraft.name.trim(),
        phone: resDraft.phone.trim(),
        guests: Number(resDraft.guests) || 1,
        time: resDraft.time.trim(),
        table: resDraft.table,
        status: "Confirmed",
        note: resDraft.note.trim(),
        tier: resDraft.tier === "none" ? null : resDraft.tier,
      },
    ]);
    setFlash(`Reservation for ${resDraft.name.trim()} confirmed.`);
    setResDraft(emptyResDraft);
    setResOpen(false);
  };

  const seatReservation = (id: string) => {
    const r = list.find((x) => x.id === id);
    setList((l) => l.map((x) => (x.id === id ? { ...x, status: "Seated" } : x)));
    if (r) setFlash(`${r.name} seated at ${r.table === "—" ? "next available" : r.table}.`);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={scope.role === "manager" ? `${scope.outletName} · Live floor` : "Live floor"}
        title="Floor plan"
        description="Every table, every guest. FUDR overlays loyalty context — see who's seated, their tier, and last visit, the moment they sit down."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setResOpen(true)}>
              <CalendarPlus /> Reservation
            </Button>
            <Button
              size="sm"
              onClick={() =>
                setFlash(
                  selected
                    ? `New order started for T-${selected.num}. Send to KOT when ready.`
                    : "Pick a blank table on the floor to start a new order.",
                )
              }
            >
              <Plus /> New order
            </Button>
          </>
        }
      />

      <Dialog open={resOpen} onOpenChange={setResOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New reservation</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Guest name</Label>
                <Input
                  value={resDraft.name}
                  onChange={(e) => setResDraft({ ...resDraft, name: e.target.value })}
                  placeholder="e.g. Mehta family"
                  className="mt-1.5"
                  autoFocus
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={resDraft.phone}
                  onChange={(e) => setResDraft({ ...resDraft, phone: e.target.value })}
                  placeholder="+91 98••• 00000"
                  className="mt-1.5"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>Guests</Label>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={resDraft.guests}
                  onChange={(e) => setResDraft({ ...resDraft, guests: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Time</Label>
                <Input
                  value={resDraft.time}
                  onChange={(e) => setResDraft({ ...resDraft, time: e.target.value })}
                  placeholder="e.g. 7:30 PM"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Table</Label>
                <Select
                  value={resDraft.table}
                  onValueChange={(v) => setResDraft({ ...resDraft, table: v })}
                >
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="—">Assign later</SelectItem>
                    {tableOptions.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Tier (optional)</Label>
              <Select
                value={resDraft.tier}
                onValueChange={(v) => setResDraft({ ...resDraft, tier: v })}
              >
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None / Walk-in</SelectItem>
                  <SelectItem value="Bronze">Bronze</SelectItem>
                  <SelectItem value="Silver">Silver</SelectItem>
                  <SelectItem value="Gold">Gold</SelectItem>
                  <SelectItem value="Platinum VIP">Platinum VIP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Note</Label>
              <Textarea
                value={resDraft.note}
                onChange={(e) => setResDraft({ ...resDraft, note: e.target.value })}
                placeholder="Anniversary, window seat preferred, etc."
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setResOpen(false)}>Cancel</Button>
            <Button onClick={addReservation}>Confirm reservation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {flash && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>{flash}</span>
        </div>
      )}

      {/* Top stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Stat
          label="Tables occupied"
          value={`${occupied}/${allTables.length}`}
          icon={ArmchairIcon}
          accent="text-primary"
        />
        <Stat label="Seats in use" value={`${totalCapacity}`} icon={Users} />
        <Stat
          label="VIPs seated"
          value={champions.toString()}
          icon={Crown}
          accent={champions > 0 ? "text-violet-600" : undefined}
        />
        <Stat
          label="KOT pending"
          value={pendingKot.toString()}
          icon={Bell}
          accent={pendingKot > 0 ? "text-amber-600" : undefined}
        />
        <Stat label="Reservations next 2h" value={upcomingRes.toString()} icon={CalendarPlus} />
      </div>

      {/* Mode + legend */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-md border border-border bg-card p-0.5 text-xs">
          {(["Dine-in", "Takeaway", "Delivery"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 font-semibold transition-colors",
                mode === m
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m === "Delivery" && <Truck className="h-3 w-3" />}
              {m}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          {(Object.keys(STATUS_META) as TableStatus[]).map((s) => (
            <div key={s} className="flex items-center gap-1.5">
              <span className={cn("h-2.5 w-2.5 rounded-sm", STATUS_META[s].chip)} />
              {STATUS_META[s].label}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* Floor */}
        <Card>
          <CardContent className="space-y-6 p-5">
            {floorSections.map((section) => (
              <div key={section.id}>
                <div className="mb-3 flex items-baseline gap-2">
                  <h3 className="font-display text-sm font-bold">{section.name}</h3>
                  <span className="text-xs text-muted-foreground">
                    {section.tables.filter((t) => t.status !== "blank").length} of{" "}
                    {section.tables.length} occupied
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                  {section.tables.map((t) => {
                    const m = STATUS_META[t.status];
                    const sel = selected?.section === section.id && selected?.num === t.num;
                    const customer = "customer" in t ? t.customer : undefined;
                    const tier = "tier" in t ? t.tier : undefined;
                    const dwellMin = "dwellMin" in t ? t.dwellMin : undefined;
                    const amount = "amount" in t ? t.amount : undefined;
                    const isVip = "vip" in t && t.vip;
                    return (
                      <button
                        type="button"
                        key={`${section.id}-${t.num}`}
                        onClick={() => setSelected({ section: section.id, num: t.num })}
                        className={cn(
                          "relative flex aspect-square flex-col rounded-xl border-2 p-2.5 text-left transition-all hover:shadow-md",
                          m.bg,
                          m.ring,
                          sel && "ring-2 ring-primary ring-offset-2",
                        )}
                      >
                        {isVip && (
                          <div className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-violet-500 text-white shadow-sm">
                            <Crown className="h-3 w-3" />
                          </div>
                        )}
                        <div className="flex items-start justify-between">
                          <div className="font-display text-base font-bold leading-none">
                            T-{t.num}
                          </div>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold",
                              m.chip,
                            )}
                          >
                            <span className={cn("h-1 w-1 rounded-full", m.dot)} />
                            {t.capacity}
                          </span>
                        </div>

                        {t.status === "blank" ? (
                          <div className="mt-auto text-[10px] text-muted-foreground">
                            Seats {t.capacity}
                          </div>
                        ) : (
                          <>
                            <div className="mt-1.5 min-w-0">
                              {customer && (
                                <div className="flex items-center gap-1">
                                  {tier && (
                                    <span
                                      className={cn(
                                        "h-1.5 w-1.5 shrink-0 rounded-full",
                                        TIER_COLOR[tier] ?? "bg-muted-foreground",
                                      )}
                                    />
                                  )}
                                  <span className="truncate text-[11px] font-semibold">
                                    {customer}
                                  </span>
                                </div>
                              )}
                              {tier && (
                                <div className="mt-0.5 truncate text-[9px] uppercase tracking-wider text-muted-foreground">
                                  {tier}
                                </div>
                              )}
                            </div>
                            <div className="mt-auto flex items-end justify-between gap-1">
                              <div className="text-[10px] text-muted-foreground">
                                {dwellMin}m
                              </div>
                              {amount !== undefined && amount > 0 && (
                                <div className="font-mono text-[10px] font-bold">
                                  ₹{amount.toLocaleString("en-IN")}
                                </div>
                              )}
                            </div>
                            <div className="mt-1.5 flex items-center gap-0.5">
                              <span className="grid h-5 w-5 place-items-center rounded bg-background/80 hover:bg-background">
                                <Printer className="h-2.5 w-2.5" />
                              </span>
                              <span className="grid h-5 w-5 place-items-center rounded bg-background/80 hover:bg-background">
                                <Eye className="h-2.5 w-2.5" />
                              </span>
                            </div>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right rail */}
        <div className="space-y-4">
          {/* Selected table details */}
          {selectedTable && (
            <Card className="border-primary/40">
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <ArmchairIcon className="h-4 w-4 text-primary" />
                  <span className="font-display text-sm font-semibold">
                    T-{selectedTable.t.num} · {selectedTable.section.name}
                  </span>
                  <Badge
                    className={cn("text-[10px]", STATUS_META[selectedTable.t.status].chip)}
                  >
                    {STATUS_META[selectedTable.t.status].label}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="h-7 w-7 p-0"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
              <CardContent className="space-y-3 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Capacity</span>
                  <span className="font-semibold">{selectedTable.t.capacity} seats</span>
                </div>
                {"customer" in selectedTable.t && selectedTable.t.customer && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Guest</span>
                    <span className="font-semibold">{selectedTable.t.customer}</span>
                  </div>
                )}
                {"tier" in selectedTable.t && selectedTable.t.tier && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Tier</span>
                    <span className="flex items-center gap-1 font-semibold">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          TIER_COLOR[selectedTable.t.tier] ?? "bg-muted-foreground",
                        )}
                      />
                      {selectedTable.t.tier}
                    </span>
                  </div>
                )}
                {"dwellMin" in selectedTable.t && selectedTable.t.dwellMin !== undefined && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Dwell time</span>
                    <span className="font-mono">{selectedTable.t.dwellMin}m</span>
                  </div>
                )}
                {"amount" in selectedTable.t && selectedTable.t.amount !== undefined && selectedTable.t.amount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Running total</span>
                    <span className="font-display font-bold">
                      {formatINR(selectedTable.t.amount)}
                    </span>
                  </div>
                )}
                {"fav" in selectedTable.t && selectedTable.t.fav && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Fav item</span>
                    <span className="font-semibold">{selectedTable.t.fav}</span>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setFlash(`KOT reprinted for T-${selectedTable.t.num}.`)
                    }
                  >
                    <Printer className="mr-1 h-3 w-3" /> Reprint
                  </Button>
                  <Button
                    size="sm"
                    onClick={() =>
                      setFlash(`Bill requested for T-${selectedTable.t.num}.`)
                    }
                  >
                    Request bill
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* FUDR insight banner */}
          <Card className="bg-gradient-to-br from-violet-500/10 via-primary/10 to-accent/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-violet-600" />
                <span className="font-display text-sm font-semibold">Loyalty radar</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs">
                <li className="flex items-start gap-2">
                  <Crown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600" />
                  <span>
                    <span className="font-semibold">Vikram Thakur</span> (Platinum VIP, 72 visits)
                    seated at <span className="font-mono">T-5</span>. Comp a starter?
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>
                    <span className="font-semibold">Meera Joshi</span> (T-24) — first visit in 34
                    days. Flag for win-back gesture.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>
                    Dum Biryani sold 8× this hour — push as today's combo on T-3, T-6, T-10.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Reservations queue */}
          <Card>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <CalendarPlus className="h-4 w-4 text-muted-foreground" />
                <span className="font-display text-sm font-semibold">Today's reservations</span>
                <Badge variant="outline" className="font-normal">
                  {list.length}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => setFlash("Reservations refreshed.")}
                aria-label="Refresh"
              >
                <RefreshCw className="h-3 w-3" />
              </Button>
            </div>
            <div className="divide-y divide-border">
              {list.map((r) => (
                <div key={r.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm">{r.name}</span>
                        {r.tier && (
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              TIER_COLOR[r.tier] ?? "bg-muted-foreground",
                            )}
                            title={r.tier}
                          />
                        )}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span>{r.guests} guests</span>
                        <span>•</span>
                        <span className="font-mono">{r.time}</span>
                        {r.table !== "—" && (
                          <>
                            <span>•</span>
                            <span className="font-mono">{r.table}</span>
                          </>
                        )}
                      </div>
                      <div className="mt-1 truncate text-[11px] text-muted-foreground">
                        {r.note}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                        RES_STATUS_STYLE[r.status] ?? "bg-muted text-muted-foreground",
                      )}
                    >
                      {r.status}
                    </span>
                  </div>
                  {r.status !== "Seated" && (
                    <div className="mt-2 flex justify-end">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 px-2 text-[11px]"
                        onClick={() => seatReservation(r.id)}
                      >
                        Seat now
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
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
