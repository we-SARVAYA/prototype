"use client";
import { useMemo, useState } from "react";
import {
  Filter,
  Flame,
  IndianRupee,
  Leaf,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FoodTile } from "@/components/food-tile";
import { RoleGate } from "@/components/role-gate";
import { menu, menuCategories } from "@/lib/mock-data";
import { useScope } from "@/lib/scope";
import { cn, formatINR } from "@/lib/utils";

type Item = (typeof menu)[number] & { active?: boolean };

export default function MenuItemsPage() {
  const scope = useScope();
  const isManager = scope.role === "manager";
  const [items, setItems] = useState<Item[]>(menu.map((m) => ({ ...m, active: true })));
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    name: "",
    category: menuCategories[0]?.name ?? "Starters",
    price: "",
    desc: "",
    veg: true,
    tag: "",
  });

  const resetDraft = () =>
    setDraft({
      name: "",
      category: menuCategories[0]?.name ?? "Starters",
      price: "",
      desc: "",
      veg: true,
      tag: "",
    });

  const startEdit = (i: Item) => {
    setEditingId(i.id);
    setDraft({
      name: i.name,
      category: i.category,
      price: String(i.price),
      desc: i.desc,
      veg: i.veg,
      tag: i.tag ?? "",
    });
    setOpen(true);
  };

  const startCreate = () => {
    setEditingId(null);
    resetDraft();
    setOpen(true);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setEditingId(null);
    }
  };

  const cats = useMemo(() => {
    const set = new Set<string>(menu.map((m) => m.category));
    items.forEach((i) => set.add(i.category));
    return ["All", ...Array.from(set)];
  }, [items]);

  const filtered = items.filter(
    (i) =>
      (activeCat === "All" || i.category === activeCat) &&
      (!vegOnly || i.veg) &&
      (i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.desc.toLowerCase().includes(query.toLowerCase())),
  );

  const totalActive = items.filter((i) => i.active).length;
  const avgPrice = Math.round(items.reduce((s, i) => s + i.price, 0) / Math.max(items.length, 1));

  const toggle = (id: string) =>
    setItems((l) => l.map((i) => (i.id === id ? { ...i, active: !i.active } : i)));
  const remove = (id: string) => setItems((l) => l.filter((i) => i.id !== id));

  const save = () => {
    if (!draft.name.trim() || !draft.price) return;
    if (editingId) {
      setItems((l) =>
        l.map((i) =>
          i.id === editingId
            ? {
                ...i,
                name: draft.name.trim(),
                category: draft.category,
                price: Number(draft.price),
                desc: draft.desc.trim(),
                veg: draft.veg,
                tag: draft.tag,
              }
            : i,
        ),
      );
    } else {
      setItems((l) => [
        {
          id: `m${Date.now()}`,
          name: draft.name.trim(),
          category: draft.category,
          price: Number(draft.price),
          desc: draft.desc.trim(),
          veg: draft.veg,
          tag: draft.tag,
          image: "biryani",
          active: true,
        },
        ...l,
      ]);
    }
    resetDraft();
    setEditingId(null);
    setOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow={isManager ? `${scope.outletName} · 86 list` : "Menu"}
        title={isManager ? "Today's menu — your outlet" : "Menu items"}
        description={
          isManager
            ? "Toggle items off when you run out. Brand admin owns prices and item names — message HQ if you need a change."
            : "Your full menu, synced to POS and the customer app. Toggle 86's, edit prices, and add new dishes — changes go live in seconds."
        }
        actions={
          <Dialog open={open} onOpenChange={handleOpenChange}>
            <RoleGate role="admin">
              <Button size="sm" onClick={startCreate}>
                <Plus /> New item
              </Button>
            </RoleGate>
            <DialogContent className="sm:max-w-[560px]">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit menu item" : "Add menu item"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <Label>Item name</Label>
                    <Input
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      placeholder="e.g. Hyderabadi Dum Biryani"
                      className="mt-1.5"
                      autoFocus
                    />
                  </div>
                  <div>
                    <Label>Category</Label>
                    <Select
                      value={draft.category}
                      onValueChange={(v) => setDraft({ ...draft, category: v })}
                    >
                      <SelectTrigger className="mt-1.5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {menuCategories.map((c) => (
                          <SelectItem key={c.id} value={c.name}>
                            {c.icon} {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Price (₹)</Label>
                    <Input
                      type="number"
                      value={draft.price}
                      onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                      placeholder="420"
                      className="mt-1.5"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Description</Label>
                    <Textarea
                      value={draft.desc}
                      onChange={(e) => setDraft({ ...draft, desc: e.target.value })}
                      placeholder="Slow-cooked basmati, saffron, lamb."
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Tag (optional)</Label>
                    <Select
                      value={draft.tag || "none"}
                      onValueChange={(v) => setDraft({ ...draft, tag: v === "none" ? "" : v })}
                    >
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="No tag" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No tag</SelectItem>
                        <SelectItem value="Bestseller">Bestseller</SelectItem>
                        <SelectItem value="Chef's pick">Chef's pick</SelectItem>
                        <SelectItem value="New">New</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 text-sm">
                      <Switch
                        checked={draft.veg}
                        onCheckedChange={(v) => setDraft({ ...draft, veg: v })}
                      />
                      Vegetarian
                    </label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={save}>{editingId ? "Save changes" : "Add to menu"}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Total items" value={items.length.toString()} icon={UtensilsCrossed} />
        <Stat label="Live" value={`${totalActive} of ${items.length}`} icon={Sparkles} accent="text-success" />
        <Stat label="Categories" value={menuCategories.length.toString()} icon={Filter} />
        <Stat label="Avg. price" value={formatINR(avgPrice)} icon={IndianRupee} />
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(c)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  c === activeCat
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <Switch checked={vegOnly} onCheckedChange={setVegOnly} />
              <Leaf className="h-3.5 w-3.5 text-success" />
              Veg only
            </label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items"
                className="h-8 w-56 pl-8 text-sm"
              />
            </div>
          </div>
        </div>

        <CardContent className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((i) => (
              <div
                key={i.id}
                className={cn(
                  "group flex gap-3 rounded-xl border border-border bg-card p-3 transition-shadow hover:shadow-md",
                  !i.active && "opacity-60",
                )}
              >
                <FoodTile kind={i.image} size="md" className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "grid h-3 w-3 shrink-0 place-items-center rounded-sm border",
                            i.veg ? "border-success" : "border-rose-500",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              i.veg ? "bg-success" : "bg-rose-500",
                            )}
                          />
                        </span>
                        <div className="truncate font-display text-sm font-semibold">{i.name}</div>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5">
                        <Badge variant="outline" className="text-[10px] font-normal">
                          {i.category}
                        </Badge>
                        {i.tag && (
                          <Badge variant="secondary" className="text-[10px]">
                            {i.tag === "Bestseller" && <Flame className="mr-0.5 h-2.5 w-2.5" />}
                            {i.tag}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="font-display text-base font-bold text-primary">
                      ₹{i.price}
                    </div>
                  </div>
                  <div className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{i.desc}</div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Switch checked={!!i.active} onCheckedChange={() => toggle(i.id)} />
                      <span className="text-[10px] font-semibold text-muted-foreground">
                        {i.active ? "On menu" : "86'd"}
                      </span>
                    </div>
                    <RoleGate role="admin">
                      <div className="flex gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button variant="ghost" size="sm" onClick={() => startEdit(i)}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => remove(i.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </RoleGate>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No items match your filters.
            </div>
          )}
        </CardContent>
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
