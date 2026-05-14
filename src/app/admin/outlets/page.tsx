"use client";
import { useState } from "react";
import { Building2, Check, MonitorSmartphone, Plug, Plus, ScanBarcode } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { outlets as seedOutlets } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Outlet = (typeof seedOutlets)[number];

const POS_OPTIONS = ["Petpooja", "Posist", "inResto", "Rista", "Zomato POS", "Square"] as const;
const KDS_OPTIONS = ["Connected", "Syncing", "Pending"] as const;

const emptyDraft = { name: "", city: "", pos: "Petpooja", kds: "Pending" };

export default function OutletsPage() {
  const [list, setList] = useState<Outlet[]>(seedOutlets);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);

  const connected = list.filter((o) => o.kds === "Connected").length;
  const avgRating = list.length
    ? (list.reduce((s, o) => s + o.rating, 0) / list.length).toFixed(1)
    : "—";

  const addOutlet = () => {
    if (!draft.name.trim() || !draft.city.trim()) return;
    setList((l) => [
      ...l,
      {
        id: `o-${Date.now()}`,
        name: draft.name.trim(),
        city: draft.city.trim(),
        pos: draft.pos,
        kds: draft.kds,
        members: 0,
        rating: 0,
      },
    ]);
    setDraft(emptyDraft);
    setOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Outlets & Integration"
        title="Every outlet, every system, one pane"
        description="FUDR plugs into your existing POS (Petpooja, Posist, and others) plus your KDS — no new hardware, zero staff training."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus /> Add outlet
          </Button>
        }
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add outlet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Outlet name</Label>
              <Input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Saffron House Powai"
                className="mt-1.5"
                autoFocus
              />
            </div>
            <div>
              <Label>City</Label>
              <Input
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                placeholder="e.g. Mumbai"
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>POS</Label>
                <Select value={draft.pos} onValueChange={(v) => setDraft({ ...draft, pos: v })}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {POS_OPTIONS.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>KDS status</Label>
                <Select value={draft.kds} onValueChange={(v) => setDraft({ ...draft, kds: v })}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {KDS_OPTIONS.map((k) => (
                      <SelectItem key={k} value={k}>{k}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={addOutlet}>Add outlet</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4 md:grid-cols-4">
        <StatTile label="Outlets" value={list.length.toString()} icon={Building2} />
        <StatTile label="POS connected" value={list.length.toString()} icon={Plug} accent="text-success" />
        <StatTile label="KDS connected" value={`${connected}/${list.length}`} icon={MonitorSmartphone} />
        <StatTile label="Avg. rating" value={avgRating} icon={ScanBarcode} accent="text-success" />
      </div>

      {/* Integration banner */}
      <Card className="mt-4 overflow-hidden bg-gradient-to-r from-primary/5 to-accent/10">
        <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Plug className="h-3.5 w-3.5" /> Zero-friction integration
            </div>
            <div className="mt-1 font-display text-base font-semibold">
              FUDR connects directly to your billing and kitchen systems
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {POS_OPTIONS.map((p) => (
              <div key={p} className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold">
                {p} <Check className="ml-1 inline h-3 w-3 text-success" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Outlets table */}
      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Outlet</th>
                <th className="px-5 py-3 font-semibold">City</th>
                <th className="px-5 py-3 font-semibold">POS</th>
                <th className="px-5 py-3 font-semibold">KDS status</th>
                <th className="px-5 py-3 font-semibold text-right">Members</th>
                <th className="px-5 py-3 font-semibold text-right">Rating</th>
              </tr>
            </thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id} className="border-t border-border hover:bg-secondary/30">
                  <td className="px-5 py-3 font-semibold">{o.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{o.city}</td>
                  <td className="px-5 py-3">
                    <Badge variant="outline" className="font-normal">{o.pos}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        o.kds === "Connected"
                          ? "bg-success/15 text-success"
                          : o.kds === "Syncing"
                            ? "bg-warning/15 text-[hsl(var(--warning-foreground))]"
                            : "bg-muted text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-1.5 w-1.5 rounded-full",
                          o.kds === "Connected" ? "bg-success" : o.kds === "Syncing" ? "bg-warning animate-pulse" : "bg-muted-foreground",
                        )}
                      />
                      {o.kds}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-xs">{o.members.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3 text-right">
                    {o.rating > 0 ? (
                      <Badge variant="secondary">{o.rating.toFixed(1)} ★</Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function StatTile({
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
