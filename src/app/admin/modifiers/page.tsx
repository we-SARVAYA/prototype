"use client";
import { useState } from "react";
import {
  Check,
  CheckSquare,
  Copy,
  Layers,
  Package,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { combos, modifierGroups } from "@/lib/mock-data";
import { cn, formatINR } from "@/lib/utils";

type ModGroup = (typeof modifierGroups)[number];
type Combo = (typeof combos)[number];

const emptyGroupDraft = { name: "", required: false, multi: false };
const emptyComboDraft = { name: "", desc: "", price: "", discountPct: "" };

export default function ModifiersPage() {
  const [groups, setGroups] = useState<ModGroup[]>(modifierGroups);
  const [bundles, setBundles] = useState<Combo[]>(combos);
  const [tab, setTab] = useState<"modifiers" | "combos">("modifiers");
  const [open, setOpen] = useState(false);
  const [groupDraft, setGroupDraft] = useState(emptyGroupDraft);
  const [comboDraft, setComboDraft] = useState(emptyComboDraft);

  const totalOptions = groups.reduce((s, g) => s + g.options.length, 0);
  const activeCombos = bundles.filter((c) => c.active).length;
  const comboGmv = bundles.reduce((s, c) => s + c.price * c.sold, 0);

  const toggleCombo = (id: string) =>
    setBundles((l) => l.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));

  const addGroup = () => {
    if (!groupDraft.name.trim()) return;
    setGroups((l) => [
      ...l,
      {
        id: `mg-${Date.now()}`,
        name: groupDraft.name.trim(),
        required: groupDraft.required,
        multi: groupDraft.multi,
        applies: 0,
        options: [],
      },
    ]);
    setGroupDraft(emptyGroupDraft);
    setOpen(false);
  };

  const addCombo = () => {
    if (!comboDraft.name.trim()) return;
    const price = Number(comboDraft.price) || 0;
    const discountPct = Number(comboDraft.discountPct) || 0;
    const desc = comboDraft.desc.trim();
    const items = desc ? desc.split("+").length : 0;
    setBundles((l) => [
      ...l,
      {
        id: `cb-${Date.now()}`,
        name: comboDraft.name.trim(),
        desc,
        items,
        price,
        discountPct,
        active: true,
        sold: 0,
      },
    ]);
    setComboDraft(emptyComboDraft);
    setOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Menu structure"
        title="Modifiers & Combos"
        description="Modifiers turn free-text kitchen notes into structured options. Combos drive ticket size — bundle bestsellers, set a target margin, watch them sell."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus /> New {tab === "modifiers" ? "group" : "combo"}
          </Button>
        }
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          {tab === "modifiers" ? (
            <>
              <DialogHeader>
                <DialogTitle>Create modifier group</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Group name</Label>
                  <Input
                    value={groupDraft.name}
                    onChange={(e) => setGroupDraft({ ...groupDraft, name: e.target.value })}
                    placeholder="e.g. Spice level"
                    className="mt-1.5"
                    autoFocus
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                  <div>
                    <div className="text-sm font-semibold">Required</div>
                    <div className="text-xs text-muted-foreground">Guest must pick an option</div>
                  </div>
                  <Switch
                    checked={groupDraft.required}
                    onCheckedChange={(v) => setGroupDraft({ ...groupDraft, required: v })}
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                  <div>
                    <div className="text-sm font-semibold">Multi-select</div>
                    <div className="text-xs text-muted-foreground">Allow more than one option</div>
                  </div>
                  <Switch
                    checked={groupDraft.multi}
                    onCheckedChange={(v) => setGroupDraft({ ...groupDraft, multi: v })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={addGroup}>Create</Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Create combo</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Combo name</Label>
                  <Input
                    value={comboDraft.name}
                    onChange={(e) => setComboDraft({ ...comboDraft, name: e.target.value })}
                    placeholder="e.g. Biryani Lover's Combo"
                    className="mt-1.5"
                    autoFocus
                  />
                </div>
                <div>
                  <Label>Contents</Label>
                  <Textarea
                    value={comboDraft.desc}
                    onChange={(e) => setComboDraft({ ...comboDraft, desc: e.target.value })}
                    placeholder="Dum Biryani + Mango Lassi + Gulab Jamun"
                    className="mt-1.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Price (₹)</Label>
                    <Input
                      type="number"
                      inputMode="numeric"
                      value={comboDraft.price}
                      onChange={(e) => setComboDraft({ ...comboDraft, price: e.target.value })}
                      placeholder="640"
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Discount %</Label>
                    <Input
                      type="number"
                      inputMode="numeric"
                      value={comboDraft.discountPct}
                      onChange={(e) => setComboDraft({ ...comboDraft, discountPct: e.target.value })}
                      placeholder="12"
                      className="mt-1.5"
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={addCombo}>Create</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Modifier groups" value={groups.length.toString()} icon={Layers} />
        <Stat label="Total options" value={totalOptions.toString()} icon={CheckSquare} />
        <Stat label="Active combos" value={`${activeCombos} of ${bundles.length}`} icon={Package} accent="text-success" />
        <Stat label="Combo GMV (30d)" value={formatINR(comboGmv)} icon={TrendingUp} />
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as "modifiers" | "combos")} className="mt-4">
        <TabsList>
          <TabsTrigger value="modifiers">
            <Layers className="mr-1.5 h-3.5 w-3.5" />
            Modifier groups
          </TabsTrigger>
          <TabsTrigger value="combos">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" />
            Combos
          </TabsTrigger>
        </TabsList>

        {/* MODIFIERS */}
        <TabsContent value="modifiers" className="space-y-3">
          {groups.map((g) => (
            <Card key={g.id}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="font-display text-base font-bold">{g.name}</div>
                      {g.required && <Badge className="bg-primary/15 text-primary">Required</Badge>}
                      <Badge variant="outline" className="font-normal">
                        {g.multi ? "Multi-select" : "Single-select"}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px]">
                        Applied to {g.applies} items
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm">
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {g.options.map((o) => {
                    const isDefault = "default" in o && o.default;
                    const isUp = o.delta > 0;
                    const isDown = o.delta < 0;
                    return (
                      <div
                        key={o.id}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-lg border px-3 py-2",
                          isDefault ? "border-primary bg-primary/5" : "border-border bg-background",
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={cn(
                              "grid h-4 w-4 shrink-0 place-items-center rounded border",
                              isDefault ? "border-primary bg-primary text-primary-foreground" : "border-border",
                            )}
                          >
                            {isDefault && <Check className="h-3 w-3" />}
                          </span>
                          <span className="truncate text-sm font-semibold">{o.name}</span>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 font-mono text-xs",
                            isUp && "text-rose-600",
                            isDown && "text-success",
                            !isUp && !isDown && "text-muted-foreground",
                          )}
                        >
                          {o.delta === 0 ? "—" : `${isUp ? "+" : ""}₹${o.delta}`}
                        </span>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add option
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* COMBOS */}
        <TabsContent value="combos">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Combo</th>
                    <th className="px-5 py-3 text-right font-semibold">Items</th>
                    <th className="px-5 py-3 text-right font-semibold">Price</th>
                    <th className="px-5 py-3 text-right font-semibold">Discount</th>
                    <th className="px-5 py-3 text-right font-semibold">Sold (30d)</th>
                    <th className="px-5 py-3 text-right font-semibold">GMV</th>
                    <th className="px-5 py-3 font-semibold">Active</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {bundles.map((c) => (
                    <tr key={c.id} className={cn("border-t border-border hover:bg-secondary/30", !c.active && "opacity-60")}>
                      <td className="px-5 py-3">
                        <div className="flex items-start gap-3">
                          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/20 text-base">
                            🎁
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold">{c.name}</div>
                            <div className="mt-0.5 truncate text-xs text-muted-foreground">{c.desc}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs">{c.items}</td>
                      <td className="px-5 py-3 text-right font-display font-bold">{formatINR(c.price)}</td>
                      <td className="px-5 py-3 text-right">
                        {c.discountPct > 0 ? (
                          <Badge className="bg-success/15 text-success">-{c.discountPct}%</Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs">
                        {c.sold.toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs">
                        {formatINR(c.price * c.sold)}
                      </td>
                      <td className="px-5 py-3">
                        <Switch checked={c.active} onCheckedChange={() => toggleCombo(c.id)} />
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex justify-end gap-0.5">
                          <Button variant="ghost" size="sm">
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="mt-4 bg-gradient-to-r from-primary/5 to-accent/10">
            <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-display text-base font-semibold">Build a combo with AI</div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  Pick a target price and we'll suggest combos using your top-velocity items, with target margin baked in.
                </div>
              </div>
              <Button size="sm">
                <Sparkles className="mr-1 h-3.5 w-3.5" />
                Suggest combos
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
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
