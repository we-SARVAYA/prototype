"use client";
import { useState } from "react";
import { GripVertical, LayoutGrid, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { menuCategories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Category = (typeof menuCategories)[number];

export default function CategoriesPage() {
  const [list, setList] = useState<Category[]>(menuCategories);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", icon: "🍽️", desc: "" });

  const filtered = list.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));
  const activeCount = list.filter((c) => c.active).length;
  const totalItems = list.reduce((s, c) => s + c.items, 0);

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    setList(next.map((c, idx) => ({ ...c, order: idx + 1 })));
  };

  const toggle = (id: string) =>
    setList((l) => l.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));

  const remove = (id: string) => setList((l) => l.filter((c) => c.id !== id));

  const add = () => {
    if (!draft.name.trim()) return;
    setList((l) => [
      ...l,
      {
        id: `cat${l.length + 1}-${Date.now()}`,
        name: draft.name.trim(),
        slug: draft.name.trim().toLowerCase().replace(/\s+/g, "-"),
        items: 0,
        active: true,
        order: l.length + 1,
        icon: draft.icon || "🍽️",
        desc: draft.desc.trim(),
      },
    ]);
    setDraft({ name: "", icon: "🍽️", desc: "" });
    setOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Menu structure"
        title="Categories"
        description="Group your menu the way guests browse it. Drag to reorder — the customer app and POS pick up the same order."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus /> New category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create category</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-[80px_1fr] gap-3">
                  <div>
                    <Label>Icon</Label>
                    <Input
                      value={draft.icon}
                      onChange={(e) => setDraft({ ...draft, icon: e.target.value })}
                      maxLength={2}
                      className="mt-1.5 text-center text-xl"
                    />
                  </div>
                  <div>
                    <Label>Category name</Label>
                    <Input
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      placeholder="e.g. Tandoor Specials"
                      className="mt-1.5"
                      autoFocus
                    />
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={draft.desc}
                    onChange={(e) => setDraft({ ...draft, desc: e.target.value })}
                    placeholder="Short blurb shown in the customer app"
                    className="mt-1.5"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={add}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="Categories" value={list.length.toString()} />
        <Stat label="Active" value={`${activeCount} of ${list.length}`} accent="text-success" />
        <Stat label="Total items" value={totalItems.toString()} />
      </div>

      <Card className="mt-4">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-muted-foreground" />
            <span className="font-display text-sm font-semibold">All categories</span>
            <Badge variant="outline" className="font-normal">
              {filtered.length}
            </Badge>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="h-8 w-56 pl-8 text-sm"
            />
          </div>
        </div>

        <div>
          {filtered.map((c, i) => (
            <div
              key={c.id}
              className={cn(
                "flex items-center gap-3 border-b border-border px-5 py-3 transition-colors hover:bg-secondary/30",
                !c.active && "opacity-60",
              )}
            >
              <div className="flex flex-col gap-0.5 text-muted-foreground">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  className="hover:text-foreground"
                  aria-label="Move up"
                >
                  <GripVertical className="h-3.5 w-3.5 rotate-90" />
                </button>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-lg">
                {c.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-semibold">{c.name}</div>
                  <Badge variant="secondary" className="text-[10px]">
                    {c.items} items
                  </Badge>
                  {!c.active && (
                    <Badge variant="outline" className="text-[10px]">
                      Hidden
                    </Badge>
                  )}
                </div>
                <div className="mt-0.5 truncate text-xs text-muted-foreground">{c.desc}</div>
              </div>
              <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex">
                <span className="font-mono">/{c.slug}</span>
              </div>
              <Switch checked={c.active} onCheckedChange={() => toggle(c.id)} />
              <Button variant="ghost" size="sm">
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => remove(c.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-5 py-10 text-center text-sm text-muted-foreground">
              No categories match "{query}".
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className={`font-display text-2xl font-bold ${accent ?? ""}`}>{value}</div>
        <div className="mt-0.5 text-xs text-muted-foreground">{label}</div>
      </CardContent>
    </Card>
  );
}
